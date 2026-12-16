(function(){
  const app = document.getElementById('app');
  const back = document.getElementById('back');
  const tagline = document.getElementById('tagline');
  const STORE = 'recits_coran_v1';

  function load(){
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch(e){ return {}; }
  }
  function save(s){ try{ localStorage.setItem(STORE, JSON.stringify(s)); }catch(e){} }
  function epById(id){ return EPISODES.find(e => e.id === id); }
  function getEp(id){ return load()[id] || null; }

  function go(hash){
    if (location.hash === hash) route(); else location.hash = hash;
  }

  function route(){
    const h = (location.hash || '#/').replace(/^#/, '');
    const parts = h.split('/').filter(Boolean);
    if (parts[0] === 'ep' && parts[1]) return renderEpisode(parts[1]);
    if (parts[0] === 'quiz' && parts[1]) return startQuiz(parts[1], null);
    return renderHome();
  }

  function setBack(show, fn){
    back.hidden = !show;
    back.onclick = fn || null;
  }

  function renderHome(){
    setBack(false);
    tagline.textContent = SERIES.subtitle;
    let cards = EPISODES.map(ep => {
      const p = getEp(ep.id);
      const badge = ep.status === 'soon'
        ? '<span class="badge">En préparation</span>'
        : (p ? '<span class="badge done">Quiz : ' + p.best + ' / ' + p.total + '</span>'
             : '<span class="badge">Vidéo et quiz disponibles</span>');
      return '<button class="card ' + (ep.status === 'soon' ? 'soon' : '') + '" data-ep="' + ep.id + '"' + (ep.status === 'soon' ? ' disabled' : '') + '>' +
        '<span class="tag">' + ep.tag + '</span>' +
        '<h3>' + ep.title + '</h3>' +
        '<p>' + ep.resume + '</p>' + badge + '</button>';
    }).join('');
    app.innerHTML = '<section class="hero"><h2>Comprendre, puis vérifier</h2>' +
      '<p>Chaque épisode se regarde, puis se vérifie par un quiz de dix questions. Les réponses expliquées permettent de réviser ce qui a été manqué.</p></section>' +
      '<div class="section-title">Épisodes</div><div class="list">' + cards + '</div>';
    app.querySelectorAll('[data-ep]').forEach(b => {
      if (b.disabled) return;
      b.onclick = () => go('#/ep/' + b.dataset.ep);
    });
  }

  function renderEpisode(id){
    const ep = epById(id);
    if (!ep) return renderHome();
    const p = getEp(id);
    setBack(true, () => go('#/'));
    tagline.textContent = ep.tag;
    app.innerHTML =
      '<div class="player"><video id="v" controls playsinline preload="metadata" poster="">' +
        '<source src="' + (ep.opening || ep.video) + '" type="video/mp4"></video></div>' +
      '<h2 style="margin:18px 0 4px;font-size:20px">' + ep.title + '</h2>' +
      '<div class="meta"><span class="chip">' + ep.duration + '</span>' +
        ep.sources.map(s => '<span class="chip">' + s + '</span>').join('') + '</div>' +
      '<p style="color:var(--muted);font-size:14px;margin:0 0 18px">Regardez l\'épisode en entier, puis vérifiez ce que vous avez retenu. Chaque réponse est expliquée.</p>' +
      '<button class="btn" id="q">Passer le quiz · 10 questions</button>' +
      (p ? '<div class="badge done" style="margin-top:14px">Meilleur score : ' + p.best + ' / ' + p.total + '</div>' : '');
    document.getElementById('q').onclick = () => go('#/quiz/' + id);
    if (ep.opening) {
      const v = document.getElementById('v');
      v.addEventListener('ended', function once(){
        v.removeEventListener('ended', once);
        v.querySelector('source').src = ep.video;
        v.load();
        const pr = v.play();
        if (pr && pr.catch) pr.catch(function(){});
      });
    }
  }

  function startQuiz(id, only){
    const ep = epById(id);
    if (!ep) return renderHome();
    const questions = (only === null || only === undefined)
      ? ep.quiz.map((q, i) => i)
      : only;
    const state = { ep: id, order: questions, i: 0, answers: [], only: only };
    setBack(true, () => go('#/ep/' + id));
    tagline.textContent = ep.tag + ' · quiz';
    step(state);
  }

  function step(st){
    const ep = epById(st.ep);
    if (st.i >= st.order.length) return result(st);
    const qi = st.order[st.i];
    const q = ep.quiz[qi];
    app.innerHTML =
      '<div class="q-head"><span>Question ' + (st.i + 1) + ' sur ' + st.order.length + '</span><span>' + ep.title + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.round((st.i / st.order.length) * 100) + '%"></i></div>' +
      '<p class="q">' + q.q + '</p>' +
      '<div id="opts">' + q.options.map((o, k) =>
        '<button class="opt" data-k="' + k + '">' + o + '</button>').join('') + '</div>' +
      '<div id="after"></div>';

    app.querySelectorAll('.opt').forEach(b => {
      b.onclick = () => {
        const k = Number(b.dataset.k);
        const good = k === q.answer;
        app.querySelectorAll('.opt').forEach((o, idx) => {
          o.disabled = true;
          if (idx === q.answer) o.classList.add('good');
          if (idx === k && !good) o.classList.add('bad');
        });
        st.answers.push({ qi: qi, picked: k, good: good });
        const after = document.getElementById('after');
        after.innerHTML = '<div class="why"><b>' + (good ? 'Juste.' : 'Réponse : ' + q.options[q.answer]) + '</b><br>' + q.why + '</div>' +
          '<button class="btn" id="next">' + (st.i + 1 >= st.order.length ? 'Voir mon score' : 'Question suivante') + '</button>';
        document.getElementById('next').onclick = () => { st.i++; step(st); };
      };
    });
  }

  function result(st){
    const ep = epById(st.ep);
    const total = st.order.length;
    const score = st.answers.filter(a => a.good).length;
    const wrong = st.answers.filter(a => !a.good).map(a => a.qi);
    const pct = Math.round(score / total * 100);

    const all = load();
    const prev = all[st.ep] || { best: 0, total: ep.quiz.length };
    if (st.only === null && score >= (prev.best || 0)) {
      all[st.ep] = { best: score, total: total, wrong: wrong, date: new Date().toISOString().slice(0,10) };
      save(all);
    }

    let msg;
    if (pct === 100) msg = 'Sans faute. Vous pouvez passer à l\'épisode suivant.';
    else if (pct >= 70) msg = 'Bien retenu. Relisez les réponses manquées, puis retentez pour viser le sans-faute.';
    else msg = 'À revoir : reprenez les questions manquées, puis revoyez la vidéo si besoin.';

    app.innerHTML =
      '<div class="score"><div class="big">' + score + ' / ' + total + '</div>' +
      '<p class="sub">' + ep.title + '</p><p class="msg">' + msg + '</p></div>' +
      (wrong.length ? '<div class="section-title">À réviser</div><div class="review">' +
        wrong.map(qi => '<div class="rev"><h4>' + ep.quiz[qi].q + '</h4>' +
          '<p class="right">' + ep.quiz[qi].options[ep.quiz[qi].answer] + '</p>' +
          '<p style="margin-top:6px">' + ep.quiz[qi].why + '</p></div>').join('') + '</div>' : '') +
      (wrong.length ? '<button class="btn" id="again" style="margin-top:18px">Revoir mes erreurs · ' + wrong.length + ' question' + (wrong.length > 1 ? 's' : '') + '</button>' : '') +
      '<button class="btn ghost" id="full" style="margin-top:10px">Refaire le quiz complet</button>' +
      '<button class="btn ghost" id="video">Revoir la vidéo</button>';

    const again = document.getElementById('again');
    if (again) again.onclick = () => startQuiz(st.ep, wrong);
    document.getElementById('full').onclick = () => startQuiz(st.ep, null);
    document.getElementById('video').onclick = () => go('#/ep/' + st.ep);
  }

  window.addEventListener('hashchange', route);
  route();
})();
