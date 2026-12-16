const EPISODES = [
  {
    id: "ep1",
    num: 1,
    title: "Âdam, l'origine",
    tag: "Épisode 1",
    duration: "6 min 56 + ouverture 37 s",
    video: "ep1.mp4",
    opening: "ep1_ouverture.mp4",
    sources: ["Al-Baqara", "Al-A'raf", "Al-Hijr", "Tâ-Hâ", "Sâd"],
    resume: "La création d'Âdam, le refus d'Iblîs, la faute et le repentir : deux attitudes, deux issues.",
    quiz: [
      {
        q: "Avant la création de l'homme, qu'annonce Dieu aux anges ?",
        options: ["Qu'Il va établir sur la terre un vicaire", "Qu'Il va créer les cieux et la terre", "Qu'Il va envoyer un prophète", "Qu'Il va éprouver les anges"],
        answer: 0,
        why: "Le récit s'ouvre par cette annonce : « Je vais établir sur la terre un vicaire. »"
      },
      {
        q: "Que demandent les anges en réponse ?",
        options: ["Combien de temps durera la création", "Y placeras-tu celui qui y sèmera le mal ?", "Qui sera le premier d'entre eux", "Pourquoi l'homme et non les anges"],
        answer: 1,
        why: "Ils demandent : « Y placeras-tu celui qui y sèmera le mal ? » Et Dieu répond : « Je sais ce que vous ne savez pas. »"
      },
      {
        q: "De quoi Âdam est-il façonné ?",
        options: ["De lumière", "De feu", "D'argile, de boue modelée", "D'eau et de vent"],
        answer: 2,
        why: "Le Coran dit qu'Il le façonna d'argile, de boue modelée."
      },
      {
        q: "Qui refuse de se prosterner devant Âdam ?",
        options: ["Aucun ange", "Iblîs", "Les anges les plus proches", "Tous les anges"],
        answer: 1,
        why: "Tous se prosternent sauf un : Iblîs."
      },
      {
        q: "Quel argument Iblîs donne-t-il pour justifier son refus ?",
        options: ["Qu'il est plus ancien que lui", "Qu'il ne connaît pas Âdam", "Qu'il n'a pas reçu l'ordre", "Qu'il est meilleur : créé de feu, alors qu'Âdam est créé d'argile"],
        answer: 3,
        why: "« Je suis meilleur que lui. Tu m'as créé de feu, et lui, Tu l'as créé d'argile. » C'est l'orgueil."
      },
      {
        q: "Combien d'arbres sont interdits à Âdam et à son épouse dans le jardin ?",
        options: ["Un seul", "Deux", "Tous", "Aucun"],
        answer: 0,
        why: "Un seul arbre leur est interdit."
      },
      {
        q: "Comment leur ennemi les amène-t-il à goûter de l'arbre ?",
        options: ["Par la force", "En se cachant", "En jurant qu'il est pour eux un conseiller sincère", "En menaçant de les chasser"],
        answer: 2,
        why: "Il s'approche et jure qu'il est pour eux un conseiller sincère : c'est la tromperie."
      },
      {
        q: "Que disent Âdam et son épouse après leur faute ?",
        options: ["Rien, ils se taisent", "Seigneur, nous nous sommes fait du tort à nous-mêmes ; si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons parmi les perdants", "Ce n'est pas nous, c'est l'autre", "Nous avons été trompés, punis l'ennemi"],
        answer: 1,
        why: "C'est la parole du repentir : reconnaître le tort, demander le pardon et la miséricorde."
      },
      {
        q: "Que promet Dieu après leur pardon ?",
        options: ["Qu'ils ne quitteront pas le jardin", "Qu'Il punira Iblîs sur-le-champ", "Que de Lui viendra la guidance : qui la suit ne s'égare pas et ne sera pas malheureux", "Qu'Il effacera toute trace de la faute"],
        answer: 2,
        why: "« De Moi viendra la guidance. Quiconque suit Ma guidance ne s'égare pas et ne sera pas malheureux. »"
      },
      {
        q: "Quelle est la leçon que retient l'épisode ?",
        options: ["Que la faute est définitive", "Que l'orgueil qui refuse et le repentir qui revient mènent à deux issues", "Que les anges ont toujours raison", "Que le jardin est perdu pour toujours"],
        answer: 1,
        why: "Le récit oppose deux attitudes et deux issues : l'orgueil qui refuse, et le repentir qui revient."
      }
    ]
  },
  {
    id: "ep2",
    num: 2,
    title: "Nûh et le déluge",
    tag: "Épisode 2",
    status: "soon",
    resume: "L'appel de Nûh pendant des siècles, l'arche et le déluge. Texte en préparation."
  }
];

const SERIES = {
  title: "Les récits du Coran",
  subtitle: "Série chronologique, d'Âdam à Muhammad ﷺ",
  note: "Aucune représentation d'un prophète, d'un ange ou d'un compagnon."
};
