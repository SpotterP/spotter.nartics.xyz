import type { Lang } from "./ui";

// La política de privacidad en los tres idiomas. Describe lo que hace Spotter hoy.
// Si cambia lo que se guarda o con quién se comparte, hay que cambiar el texto y la fecha.
export interface PrivacyText {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { title: string; paragraphs?: string[]; items?: string[] }[];
}

const es: PrivacyText = {
  title: "Política de privacidad",
  description: "Qué datos guarda Spotter, para qué los usa, con quién los comparte y qué puedes hacer con ellos.",
  updated: "Última actualización: 6 de diciembre de 2026",
  intro:
    "Spotter es una app y una web para crear tus rutinas, entrenar y ver tu progreso. Aquí te explicamos, sin letra pequeña, qué datos guardamos y qué haces tú con ellos.",
  sections: [
    {
      title: "Qué datos guardamos",
      items: [
        "Tu cuenta: nombre, correo electrónico y contraseña. La contraseña se guarda cifrada y nadie del equipo puede leerla.",
        "Tu foto de perfil, si decides subirla.",
        "Tus rutinas y tus entrenamientos: ejercicios, series, repeticiones, peso levantado, cómo te sentiste y tus molestias musculares.",
        "Tu peso corporal, si lo apuntas.",
        "Tus comidas, sus calorías y tu objetivo diario, si los usas.",
        "Tus amistades en Spotter y las solicitudes pendientes.",
      ],
    },
    {
      title: "Si entras con Google",
      paragraphs: [
        "Cuando entras con Google, Google nos confirma tu identidad y usamos tu nombre y tu correo para crear o abrir tu cuenta. No recibimos tu contraseña de Google.",
      ],
    },
    {
      title: "Para qué los usamos",
      items: [
        "Para que la app funcione: guardar tus rutinas, tus entrenamientos y tu progreso, y enseñártelos.",
        "Para enviarte un correo si pides recuperar tu contraseña.",
      ],
      paragraphs: [
        "No vendemos tus datos y no los usamos para publicidad. Ahora mismo no incluimos herramientas de analítica ni de seguimiento.",
      ],
    },
    {
      title: "Con quién se comparten",
      items: [
        "Tus amistades aceptadas pueden compararse contigo por músculo, y solo ven totales. Nunca ven tus entrenamientos ni tu peso corporal.",
        "Si usas la estimación de calorías con IA, el texto que escribes sobre tu comida se envía a un servicio de inteligencia artificial y a la base de alimentos USDA FoodData Central para calcular las calorías. No enviamos tu nombre ni tu correo.",
      ],
      paragraphs: ["Fuera de esto, no compartimos tus datos con nadie."],
    },
    {
      title: "Cuánto tiempo los guardamos",
      paragraphs: [
        "Guardamos tus datos mientras tengas la cuenta. Si borras tu cuenta desde Perfil, se desactiva y ya no se puede entrar con ella. Si además quieres que eliminemos tus datos de forma definitiva, pídelo al equipo de Spotter.",
      ],
    },
    {
      title: "Tus derechos",
      items: [
        "Ver y corregir tus datos: en Perfil, con Editar perfil.",
        "Llevártelos: en Perfil, con Descargar mis datos, en JSON o CSV. Con Importar mis datos los puedes volver a traer.",
        "Borrar tu cuenta: en Perfil, con Borrar mi cuenta.",
        "Reclamar: si crees que no tratamos bien tus datos, puedes acudir a la Agencia Española de Protección de Datos (aepd.es).",
      ],
    },
    {
      title: "Lo que guarda tu navegador",
      paragraphs: [
        "La web guarda en tu navegador tu sesión, el idioma y el tema (claro u oscuro) para que no tengas que ponerlos cada vez. No usamos cookies de publicidad ni de seguimiento.",
      ],
    },
    {
      title: "Cambios",
      paragraphs: ["Si cambiamos lo que hacemos con tus datos, actualizaremos esta página y su fecha."],
    },
  ],
};

const ca: PrivacyText = {
  title: "Política de privadesa",
  description: "Quines dades guarda Spotter, per a què les fa servir, amb qui les comparteix i què pots fer-hi.",
  updated: "Última actualització: 6 de desembre de 2026",
  intro:
    "Spotter és una app i una web per crear les teves rutines, entrenar i veure el teu progrés. Aquí t'expliquem, sense lletra petita, quines dades guardem i què en fas tu.",
  sections: [
    {
      title: "Quines dades guardem",
      items: [
        "El teu compte: nom, correu electrònic i contrasenya. La contrasenya es guarda xifrada i ningú de l'equip no la pot llegir.",
        "La teva foto de perfil, si decideixes pujar-la.",
        "Les teves rutines i els teus entrenaments: exercicis, sèries, repeticions, pes aixecat, com et vas sentir i les teves molèsties musculars.",
        "El teu pes corporal, si l'apuntes.",
        "Els teus àpats, les seves calories i el teu objectiu diari, si els fas servir.",
        "Les teves amistats a Spotter i les sol·licituds pendents.",
      ],
    },
    {
      title: "Si entres amb Google",
      paragraphs: [
        "Quan entres amb Google, Google ens confirma la teva identitat i fem servir el teu nom i el teu correu per crear o obrir el teu compte. No rebem la teva contrasenya de Google.",
      ],
    },
    {
      title: "Per a què les fem servir",
      items: [
        "Perquè l'app funcioni: guardar les teves rutines, els teus entrenaments i el teu progrés, i mostrar-te'ls.",
        "Per enviar-te un correu si demanes recuperar la contrasenya.",
      ],
      paragraphs: [
        "No venem les teves dades i no les fem servir per a publicitat. Ara mateix no incloem eines d'analítica ni de seguiment.",
      ],
    },
    {
      title: "Amb qui es comparteixen",
      items: [
        "Les teves amistats acceptades es poden comparar amb tu per múscul, i només veuen totals. Mai veuen els teus entrenaments ni el teu pes corporal.",
        "Si fas servir l'estimació de calories amb IA, el text que escrius sobre el teu àpat s'envia a un servei d'intel·ligència artificial i a la base d'aliments USDA FoodData Central per calcular les calories. No enviem el teu nom ni el teu correu.",
      ],
      paragraphs: ["Fora d'això, no compartim les teves dades amb ningú."],
    },
    {
      title: "Quant de temps les guardem",
      paragraphs: [
        "Guardem les teves dades mentre tinguis el compte. Si esborres el teu compte des de Perfil, es desactiva i ja no s'hi pot entrar. Si a més vols que eliminem les teves dades de manera definitiva, demana-ho a l'equip de Spotter.",
      ],
    },
    {
      title: "Els teus drets",
      items: [
        "Veure i corregir les teves dades: a Perfil, amb Editar perfil.",
        "Endur-te-les: a Perfil, amb Descarregar les meves dades, en JSON o CSV. Amb Importar les meves dades les pots tornar a portar.",
        "Esborrar el teu compte: a Perfil, amb Esborrar el meu compte.",
        "Reclamar: si creus que no tractem bé les teves dades, pots anar a l'Agència Espanyola de Protecció de Dades (aepd.es).",
      ],
    },
    {
      title: "Què guarda el teu navegador",
      paragraphs: [
        "La web guarda al teu navegador la sessió, l'idioma i el tema (clar o fosc) perquè no els hagis de posar cada vegada. No fem servir galetes de publicitat ni de seguiment.",
      ],
    },
    {
      title: "Canvis",
      paragraphs: ["Si canviem el que fem amb les teves dades, actualitzarem aquesta pàgina i la seva data."],
    },
  ],
};

const en: PrivacyText = {
  title: "Privacy policy",
  description: "What data Spotter keeps, what it uses it for, who it is shared with and what you can do with it.",
  updated: "Last updated: 6 December 2026",
  intro:
    "Spotter is an app and a website to create your routines, train and see your progress. Here we explain, in plain words, what data we keep and what you can do with it.",
  sections: [
    {
      title: "What data we keep",
      items: [
        "Your account: name, email and password. The password is stored encrypted and nobody on the team can read it.",
        "Your profile photo, if you choose to upload one.",
        "Your routines and workouts: exercises, sets, reps, weight lifted, how you felt and your muscle soreness.",
        "Your body weight, if you log it.",
        "Your meals, their calories and your daily goal, if you use them.",
        "Your friends in Spotter and pending requests.",
      ],
    },
    {
      title: "If you sign in with Google",
      paragraphs: [
        "When you sign in with Google, Google confirms your identity to us and we use your name and email to create or open your account. We do not receive your Google password.",
      ],
    },
    {
      title: "What we use it for",
      items: [
        "To make the app work: keeping your routines, workouts and progress, and showing them to you.",
        "To send you an email if you ask to recover your password.",
      ],
      paragraphs: [
        "We do not sell your data and we do not use it for advertising. Right now we do not include analytics or tracking tools.",
      ],
    },
    {
      title: "Who it is shared with",
      items: [
        "Friends you have accepted can compare with you by muscle, and they only see totals. They never see your workouts or your body weight.",
        "If you use the AI calorie estimate, the text you write about your meal is sent to an artificial intelligence service and to the USDA FoodData Central food database to work out the calories. We do not send your name or email.",
      ],
      paragraphs: ["Apart from this, we do not share your data with anyone."],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep your data while you have an account. If you delete your account from Profile, it is deactivated and you can no longer sign in with it. If you also want us to erase your data permanently, ask the Spotter team.",
      ],
    },
    {
      title: "Your rights",
      items: [
        "See and correct your data: in Profile, with Edit profile.",
        "Take it with you: in Profile, with Download my data, as JSON or CSV. With Import my data you can bring it back.",
        "Delete your account: in Profile, with Delete my account.",
        "Complain: if you think we are not handling your data properly, you can contact the Spanish Data Protection Agency (aepd.es).",
      ],
    },
    {
      title: "What your browser keeps",
      paragraphs: [
        "The website stores your session, language and theme (light or dark) in your browser so you do not have to set them every time. We do not use advertising or tracking cookies.",
      ],
    },
    {
      title: "Changes",
      paragraphs: ["If what we do with your data changes, we will update this page and its date."],
    },
  ],
};

export const privacy: Record<Lang, PrivacyText> = { es, ca, en };
