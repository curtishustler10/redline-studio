export type Lang = "fr" | "en";

const fr = {
  nav: {
    items: ["Bienvenue", "Diagnostic", "Les 5 axes", "Réalisations", "Ce que vous recevez", "La méthode", "Offres"],
    cta: "Réserver un appel",
    portal: "Mon projet",
  },
  hero: {
    kicker: "Agence digitale · sites, présence en ligne, outils de gestion",
    titleA: "Votre digital doit vous rapporter.",
    titleB: "On s’en\u00A0assure.",
    sub: "Nous faisons des sites où vos clients réservent, commandent ou demandent un devis tout seuls, une présence en ligne qui mène au bon endroit, et les outils pour tout suivre sans tableau à la main. Audit offert sous 48\u00A0h.",
    cta: "Commencer le diagnostic",
    chips: ["2 minutes", "Gratuit", "Résultat immédiat"],
    note: "tirez le fil",
  },
  diagnostic: {
    title: "Le diagnostic",
    sub: "Trois étapes pour comprendre ce qui freine vos ventes en ligne.",
    steps: [
      { icon: "🎯", title: "Nous auditons votre présence", body: "Site, réservation, avis Google, référencement local : nous mesurons chaque axe et repérons où les clients vous échappent." },
      { icon: "💰", title: "Nous chiffrons le manque à gagner", body: "Avec vos vrais chiffres, nous estimons ce que vous laissez filer chaque mois. Pas d'estimation gonflée." },
      { icon: "⚡", title: "Nous vous remettons un plan clair", body: "Priorités, gains attendus, délais. Vous repartez avec une feuille de route en français normal, que vous travailliez avec nous ou non." },
    ],
  },
  quiz: {
    badge: "Diagnostic interactif · 2 min",
    title: "Quel axe vous fait perdre des ventes ?",
    sub: "5 questions. Nous notons vos 5 axes et vous montrons celui qui est en zone rouge.",
    start: "Démarrer le diagnostic",
    progress: "Question",
    of: "sur",
    back: "Retour",
    bizType: {
      question: "Votre type d'activité",
      options: {
        ecommerce: { label: "E-commerce", hint: "Vente en ligne" },
        b2b: { label: "B2B", hint: "Vente à d'autres entreprises" },
        services: { label: "Prestations de services", hint: "RDV, devis, clients locaux" },
      },
    },
    questionsByType: {
      ecommerce: [
        {
          q: "Vos fiches produits et votre tunnel d'achat poussent-ils à l'achat ?",
          options: ["Oui, un parcours d'achat clair et optimisé", "Correct, mais des frictions subsistent", "Non, peu de ventes viennent du site"],
        },
        {
          q: "Récupérez-vous les emails et relancez-vous les paniers abandonnés ?",
          options: ["Oui, capture d'emails + relance panier automatique", "Je capture des emails, sans relance", "Non, ni capture ni relance"],
        },
        {
          q: "Avez-vous des séquences email automatiques (bienvenue, panier, post-achat) ?",
          options: ["Oui, plusieurs séquences tournent", "Une ou deux, faites à la main", "Aucune séquence"],
        },
        {
          q: "Êtes-vous visible sur Google (Shopping, recherches produits) ?",
          options: ["Oui, je ressors sur mes produits clés", "Un peu, sur ma marque seulement", "Non, invisible sans pub"],
        },
        {
          q: "Comment attirez-vous du trafic vers votre boutique ?",
          options: ["Un canal payant rentable tourne (ads, social)", "Des essais irréguliers", "Presque pas de trafic"],
        },
      ],
      b2b: [
        {
          q: "Votre site inspire-t-il confiance et pousse-t-il à la prise de contact ?",
          options: ["Oui, positionnement clair et appels à l'action", "Correct, mais peu convaincant", "Non, c'est surtout une plaquette"],
        },
        {
          q: "Un visiteur intéressé peut-il facilement demander une démo ou un devis ?",
          options: ["Oui, prise de RDV / formulaire en 1 clic", "Il doit m'écrire ou m'appeler", "Rien n'est prévu, il repart"],
        },
        {
          q: "Relancez-vous automatiquement vos prospects (nurturing, CRM) ?",
          options: ["Oui, séquences et CRM en place", "Relances manuelles, quand j'y pense", "Aucune relance"],
        },
        {
          q: "Vous trouve-t-on sur Google / LinkedIn pour votre expertise ?",
          options: ["Oui, je ressors sur mes sujets clés", "Un peu, sur mon nom d'entreprise", "Non, on ne me trouve pas"],
        },
        {
          q: "Comment générez-vous de nouveaux prospects aujourd'hui ?",
          options: ["Prospection ou ads qui tournent", "Surtout réseau et bouche-à-oreille", "Très peu de nouveaux prospects"],
        },
      ],
      services: [
        {
          q: "Votre site transforme-t-il les visiteurs en demandes (formulaire, appel, devis) ?",
          options: ["Oui, un parcours clair mène à l'action", "Un peu, mais ce n'est pas optimisé", "Non, c'est surtout une vitrine"],
        },
        {
          q: "Quand un visiteur intéressé arrive, que se passe-t-il ?",
          options: ["Il réserve ou laisse ses coordonnées en 1 clic", "Il doit m'écrire ou m'appeler", "Il repart sans laisser de trace"],
        },
        {
          q: "Avez-vous un suivi automatique (email/WhatsApp : confirmations, rappels, relances) ?",
          options: ["Oui, c'est automatisé", "Je le fais à la main, quand j'y pense", "Aucun suivi"],
        },
        {
          q: "Vous trouve-t-on sur Google quand on cherche votre service près de chez vous ?",
          options: ["Oui, je ressors dans les premiers résultats / la carte", "Parfois, sur mon nom seulement", "Non, je suis invisible"],
        },
        {
          q: "Comment attirez-vous de nouveaux visiteurs aujourd'hui ?",
          options: ["Un canal d'acquisition tourne (pub, contenu)", "Surtout du bouche-à-oreille, par à-coups", "Je n'attire quasiment personne"],
        },
      ],
    },
    bricks: {
      site: "Site qui convertit",
      capture: "Capture & réservation",
      followup: "Suivi automatisé",
      seo: "SEO local",
      acquisition: "Acquisition",
    },
    zones: { red: "Zone rouge", warn: "À renforcer", ok: "Solide" },
    result: {
      heading: "Votre diagnostic",
      scoreLabel: "Score écosystème",
      weakestLabel: "Votre plus grosse fuite",
      weakestHint: "C'est l'axe à corriger en priorité pour débloquer des ventes.",
      formTitle: "Recevez votre plan d'action personnalisé",
      formSub: "Nous vous envoyons les priorités et le manque à gagner estimé pour votre cas.",
      name: "Prénom",
      email: "Email",
      submit: "Recevoir mon plan",
      sending: "Envoi…",
      successTitle: "C'est noté ✅",
      successBody: "Nous vous répondons sous 24 h (jours ouvrés) avec votre plan. Un email de confirmation vient de partir.",
      error: "Une erreur est survenue. Réessayez, ou écrivez-nous directement sur WhatsApp.",
      privacy: "Pas de spam. Vos infos servent uniquement à préparer votre diagnostic.",
      restart: "Refaire le test",
    },
  },
  briques: {
    title: "Les 5 axes d'un écosystème qui vend",
    sub: "Un site n'est qu'un axe. Il en faut cinq pour transformer l'attention en revenus.",
    items: [
      { n: "01", title: "Site qui convertit", body: "Rapide, clair, orienté action. Chaque page a un objectif et le guide vers le clic." },
      { n: "02", title: "Capture & réservation", body: "Formulaire, prise de rendez-vous, devis en ligne : un visiteur intéressé ne repart plus les mains vides." },
      { n: "03", title: "Suivi automatisé", body: "Email et WhatsApp : confirmations, rappels, relances. Le suivi qui fait revenir et acheter." },
      { n: "04", title: "SEO local", body: "Fiche Google, mots-clés de proximité, avis : vous apparaissez là où vos clients cherchent." },
      { n: "05", title: "Acquisition", body: "Publicité ciblée quand c'est pertinent, pour amorcer la pompe et accélérer les résultats." },
    ],
  },
  cases: {
    kicker: "Études de cas",
    title: "Nous ne livrons pas des sites. Nous réglons des problèmes de vente.",
    sub: "Chaque projet part d'un point précis où la marque perdait des clients. Voici ce que nous avons construit, et ce que ça change.",
    visit: "Voir le site en ligne",
    read: "Lire l'étude de cas",
    changeLabel: "Ce que ça change",
    featured: {
      name: "Ahukini Swimwear",
      slug: "ahukini",
      sector: "Maillots de bain transformables · Shopify sur-mesure",
      title: "Un produit qui se comprend en le voyant. Une boutique construite autour de ce geste.",
      body: "La jupe se clipse sur le maillot, et le voilà robe. Un concept fort, mais impossible à expliquer en une ligne, avec un ensemble de trois pièces qui n'ont pas forcément la même taille. Nous avons conçu toute la boutique autour de la transformation, de l'accueil au panier, pour que la cliente comprenne en une seconde et commande sans hésiter.",
      points: [
        ["Le concept en un geste", "Un interrupteur Maillot / Robe dès l'accueil : la cliente voit la transformation avant de lire une ligne."],
        ["Zéro erreur de taille", "Une taille par pièce, un récapitulatif « Tu achètes l'ensemble complet » avant le panier, le guide des tailles en fenêtre."],
        ["Un panier qui fait monter la commande", "Jauge de livraison offerte dans le tiroir panier, réglable par la marque sans toucher au code. Avis vérifiés affichés en direct."],
      ],
      url: "https://ahukini-swimwear.com/",
      domain: "ahukini-swimwear.com",
    },
    items: [
      { name: "Maya's Hair Products", slug: "mayas-hair", sector: "Soins capillaires · e-commerce", image: "/projets/maya-hair.webp", url: "https://mayahairproducts.com/", result: "ROAS 5,6x dès le premier mois", summary: "De bons produits sur un thème générique, et de la publicité achetée sans savoir si elle rapportait. Nous avons refait la boutique, puis repris les campagnes Meta.", changes: ["Thème Shopify sur-mesure, aux couleurs du logo", "Achat par problème capillaire dès l'accueil", "Campagnes pilotées sur les nouvelles clientes, pas sur le réachat"] },
      { name: "Movaé Flow", slug: "movae-flow", sector: "Institut de beauté · Calvados", image: "/projets/movae-flow.webp", url: "https://movaeflow.com/", result: "Réservation, caisse et fidélité dans un seul outil", summary: "Une cinquantaine de soins aux durées différentes, sans outil pour les réserver. Nous avons construit l'application complète, en production depuis juin 2026.", changes: ["Rendez-vous pris 24 h/24, même institut fermé", "Plus de double réservation ni de créneau intenable", "Fidélité dans Apple et Google Wallet, cartes cadeaux vendues en ligne"] },
      { name: "Auto Rent Moorea", sector: "Location de voitures · Polynésie française", image: "/projets/auto-rent-moorea.webp", url: "https://www.autorentmoorea.com/", result: "Le site de réservation et l'outil de gestion, à la place de Planyo", summary: "Un loueur de voitures, de la citadine au mini-van 9\u00A0places, qui gérait tout dans Planyo. Nous avons construit le site où le client réserve et paie son acompte, et le back-office qui fait tourner l'agence.", changes: ["Réservation en ligne en quatre étapes, pièces déposées depuis l'e-mail de confirmation", "Tout le parc sur une vue horaire, chevauchements signalés en rouge", "Contrat signé sur iPad au comptoir, facture reprise de la réservation"] },
      { name: "Mystic Essence", slug: "mystic-essence", sector: "Soins & bijoux artisanaux · e-commerce", image: "/projets/mystic-essence.webp", url: "https://mysticessence.com.au/", result: "Boutique refondue après un audit de conversion en 10 points", summary: "Des produits qui se vendent par l'histoire et la matière, sur un thème standard. Le budget publicitaire partait avant que la boutique soit prête à vendre.", changes: ["Thème Shopify retravaillé pour la marque", "Fiche produit et panier corrigés : confiance, paiement, livraison offerte", "Publicité recadrée : contenu et reciblage avant le trafic froid"] },
      { name: "Baroude et Recettes", sector: "Savonnerie artisanale · Île-de-France", image: "/projets/baroude-et-recettes.webp", url: "https://baroudeetrecettes.fr/", result: "Boutique, ateliers et histoire de marque réunis", summary: "Une savonnerie à froid qui vend en ligne et anime des ateliers de fabrication. Nous avons réuni la boutique et la vitrine de la marque au même endroit.", changes: ["Boutique en ligne", "Ateliers de fabrication mis en avant", "Contenu de marque : valeurs, fabrication, conseils"] },
    ],
  },
  method: {
    title: "La méthode",
    sub: "Huit étapes, de l'audit à la croissance.",
    steps: [
      { n: "01", title: "Audit", body: "Nous analysons votre présence et vos chiffres." },
      { n: "02", title: "Maquette", body: "Vous voyez votre futur site avant qu'une ligne de code soit écrite." },
      { n: "03", title: "Développement", body: "Site rapide, responsive, sans dette technique." },
      { n: "04", title: "Réservation", body: "Prise de rendez-vous et capture intégrées." },
      { n: "05", title: "SEO local", body: "Fiche Google, mots-clés, structure optimisée." },
      { n: "06", title: "Lancement", body: "Mise en ligne, tests, et nous vous montrons comment tout marche." },
      { n: "07", title: "Acquisition", body: "Publicité ciblée pour amorcer le trafic." },
      { n: "08", title: "Suivi", body: "Nous mesurons, ajustons, et restons votre interlocuteur." },
    ],
  },
  services: {
    kicker: "Ce que nous faisons",
    title: "Trois familles, un seul but\u00A0: que vos clients passent à l'action.",
    families: [
      {
        name: "Des sites qui font agir le client",
        body: "Pas une simple vitrine\u00A0: un site où le client réserve, loue, commande ou demande un devis, tout seul, à n'importe quelle heure.",
        examples: ["Réserver une table ou un soin", "Louer un véhicule", "Commander à emporter", "Demander un devis"],
      },
      {
        name: "Une présence en ligne propre",
        body: "Une fiche Google à jour, et des liens Instagram et Facebook qui mènent au bon endroit, pas à une page morte.",
        examples: ["Horaires, téléphone, photos à jour", "Lien en bio qui ouvre la réservation", "Avis Google mis en avant"],
      },
      {
        name: "Des outils de gestion",
        body: "Des logiciels qui font gagner du temps\u00A0: vos réservations, vos véhicules, vos commandes et vos clients au même endroit, sans tableau à la main.",
        examples: ["Planning des réservations", "Suivi des véhicules", "Fichier clients à vous", "Commandes et factures"],
      },
    ],
    note: "Tout est à vous\u00A0: le site, l'outil et votre fichier clients. Vous pouvez vous en servir pour vos publicités.",
    casesLink: "Voir nos réalisations",
  },
  offers: {
    kicker: "Nos offres e-commerce",
    title: "Trois chantiers précis, livrés en 10 jours.",
    sub: "Posés dans vos outils (Shopify, Klaviyo, Brevo), au design de votre marque. Chaque projet est chiffré après un appel de 30 minutes, pour votre cas.",
    delay: "Livré en 10 jours",
    badge: "Jusqu'au 15/12",
    guaranteeLabel: "Garantie « rentabilisé »",
    tiers: [
      {
        name: "Pack Fêtes",
        tagline: "Vos emails automatiques, plus les 3 campagnes qui font la fin d'année.",
        features: ["Bienvenue (3 emails), panier abandonné (3), après-achat (2)", "3 campagnes : Black Friday, Noël, dernière minute", "Au design de votre marque, posés dans votre outil"],
        guarantee: true,
        featured: true,
      },
      {
        name: "Relances qui vendent",
        tagline: "Les emails qui rattrapent les paniers et font revenir vos clientes, toute l'année.",
        features: ["Bienvenue (3 emails)", "Panier abandonné (3 emails)", "Après-achat (2 emails)"],
        guarantee: true,
        featured: false,
      },
      {
        name: "Page produit qui convertit",
        tagline: "La page où vos clientes décident, refaite pour le téléphone.",
        features: ["Maquette d'abord : vous validez avant toute ligne de code", "Confiance, livraison et paiement visibles au moment de décider", "Bouton d'achat toujours à portée sur mobile"],
        guarantee: false,
        featured: false,
      },
    ],
    guarantee: "Si en 60 jours vos relances n'ont pas rapporté plus que leur prix, nous continuons de les améliorer gratuitement jusqu'à ce que ce soit le cas. Mesure : les ventes attribuées aux relances dans votre outil.",
    more: "Et tout le reste d'une agence digitale : site sur-mesure, réservation, SEO local, publicité.",
    moreLink: "Voir les 5 axes",
  },
  audit: {
    title: "Commencez par l'audit offert",
    body: "Nous faisons le parcours d'une cliente sur votre boutique : inscription, panier abandonné, page produit. Vous recevez ce qu'elle a reçu (ou pas), ce qui la fait décrocher, et la maquette de votre page produit corrigée.",
    chips: ["Sous 48\u00A0h", "Gratuit", "Sans engagement"],
  },
  closing: {
    title: "Vos visiteurs ajoutent au panier. Combien paient ?",
    sub: "Réservez 30 minutes : nous regardons votre boutique ensemble et vous repartez avec au moins une correction à faire, que vous travailliez avec nous ou non.",
    primary: "Réserver un appel de 30 min",
    secondary: "Faire le diagnostic",
  },
  portal: {
    title: "Mon projet",
    subtitle: "Entrez le code d'accès que nous vous avons transmis.",
    code: "Code d'accès",
    submit: "Ouvrir mon projet",
    errors: {
      code: "Ce code ne correspond à aucun projet. Vérifiez-le et réessayez.",
      locked: "Trop d'essais. Réessayez dans 15 minutes.",
      server: "Une erreur est survenue de notre côté. Réessayez dans un instant.",
      expired: "Votre session a expiré : entrez à nouveau votre code.",
      logout: "Vous êtes déconnecté.",
    },
    noAccountQ: "Pas encore de code ?",
    noAccountA: "Écrivez-nous, nous vous créons votre accès.",
    back: "← Retour au site",
  },
  footer: {
    rights: "Tous droits réservés.",
    tagline: "Le fil rouge entre vous et vos clients.",
  },
} as const;

const en = {
  nav: {
    items: ["Welcome", "Diagnostic", "The 5 pillars", "Our work", "What you get", "The method", "Offers"],
    cta: "Book a call",
    portal: "My project",
  },
  hero: {
    kicker: "Digital agency · websites, online presence, management tools",
    titleA: "Your digital should pay you back.",
    titleB: "We make sure it\u00A0does.",
    sub: "We build websites where your customers book, order or ask for a quote on their own, an online presence that leads to the right place, and the tools to track it all without spreadsheets. Free audit within 48\u00A0h.",
    cta: "Start the diagnostic",
    chips: ["2 minutes", "Free", "Instant result"],
    note: "pull the thread",
  },
  diagnostic: {
    title: "The diagnostic",
    sub: "Three steps to understand what's holding back your online sales.",
    steps: [
      { icon: "🎯", title: "We audit your presence", body: "Site, bookings, Google reviews, local search: we measure every pillar and find where customers slip away." },
      { icon: "💰", title: "We put a number on what you're missing", body: "Using your real figures, we estimate what slips away each month. No inflated guesses." },
      { icon: "⚡", title: "We hand you a clear plan", body: "Priorities, expected gains, timelines. You leave with a plain-English roadmap, whether you work with us or not." },
    ],
  },
  quiz: {
    badge: "Interactive diagnostic · 2 min",
    title: "Which pillar is costing you sales?",
    sub: "5 questions. We score your 5 pillars and show you the one in the red zone.",
    start: "Start the diagnostic",
    progress: "Question",
    of: "of",
    back: "Back",
    bizType: {
      question: "Your business type",
      options: {
        ecommerce: { label: "E-commerce", hint: "Selling online" },
        b2b: { label: "B2B", hint: "Selling to other businesses" },
        services: { label: "Services", hint: "Bookings, quotes, local clients" },
      },
    },
    questionsByType: {
      ecommerce: [
        {
          q: "Do your product pages and checkout drive purchases?",
          options: ["Yes, a clear optimised buying journey", "Okay, but there's friction", "No, few sales come from the site"],
        },
        {
          q: "Do you capture emails and recover abandoned carts?",
          options: ["Yes, email capture + automatic cart recovery", "I capture emails, but no recovery", "No capture or recovery"],
        },
        {
          q: "Do you have automated email flows (welcome, cart, post-purchase)?",
          options: ["Yes, several flows running", "One or two, done manually", "No flows"],
        },
        {
          q: "Are you visible on Google (Shopping, product searches)?",
          options: ["Yes, I rank for my key products", "A little, on my brand only", "No, invisible without ads"],
        },
        {
          q: "How do you drive traffic to your store?",
          options: ["A profitable paid channel is running (ads, social)", "Irregular experiments", "Almost no traffic"],
        },
      ],
      b2b: [
        {
          q: "Does your site build trust and prompt contact?",
          options: ["Yes, clear positioning and calls to action", "Okay, but not convincing", "No, it's mostly a brochure"],
        },
        {
          q: "Can an interested visitor easily request a demo or quote?",
          options: ["Yes, booking / form in one click", "They have to email or call me", "Nothing set up, they leave"],
        },
        {
          q: "Do you follow up with prospects automatically (nurturing, CRM)?",
          options: ["Yes, sequences and CRM in place", "Manual follow-ups, when I remember", "No follow-up"],
        },
        {
          q: "Are you found on Google / LinkedIn for your expertise?",
          options: ["Yes, I rank for my key topics", "A little, on my company name", "No, I'm not found"],
        },
        {
          q: "How do you generate new prospects today?",
          options: ["Outbound or ads running", "Mostly network and word of mouth", "Very few new prospects"],
        },
      ],
      services: [
        {
          q: "Does your site turn visitors into enquiries (form, call, quote)?",
          options: ["Yes, a clear path leads to action", "Somewhat, but it's not optimised", "No, it's mostly a brochure"],
        },
        {
          q: "When an interested visitor lands, what happens?",
          options: ["They book or leave details in one click", "They have to email or call me", "They leave without a trace"],
        },
        {
          q: "Do you have automated follow-up (email/WhatsApp: confirmations, reminders, win-backs)?",
          options: ["Yes, it's automated", "I do it by hand, when I remember", "No follow-up"],
        },
        {
          q: "Are you found on Google when someone searches your service nearby?",
          options: ["Yes, I show up in top results / the map", "Sometimes, only on my name", "No, I'm invisible"],
        },
        {
          q: "How do you attract new visitors today?",
          options: ["A working acquisition channel (ads, content)", "Mostly word-of-mouth, in bursts", "I attract almost no one"],
        },
      ],
    },
    bricks: {
      site: "A converting site",
      capture: "Capture & booking",
      followup: "Automated follow-up",
      seo: "Local SEO",
      acquisition: "Acquisition",
    },
    zones: { red: "Red zone", warn: "Needs work", ok: "Solid" },
    result: {
      heading: "Your diagnostic",
      scoreLabel: "Ecosystem score",
      weakestLabel: "Your biggest leak",
      weakestHint: "This is the pillar to fix first to unlock sales.",
      formTitle: "Get your personalised action plan",
      formSub: "We'll send you the priorities and the estimated lost revenue for your case.",
      name: "First name",
      email: "Email",
      submit: "Get my plan",
      sending: "Sending…",
      successTitle: "Got it ✅",
      successBody: "We'll reply within 24 hours (business days) with your plan. A confirmation email is on its way.",
      error: "Something went wrong. Try again, or message us directly on WhatsApp.",
      privacy: "No spam. Your details are only used to prepare your diagnostic.",
      restart: "Retake the test",
    },
  },
  briques: {
    title: "The 5 pillars of an ecosystem that sells",
    sub: "A website is just one pillar. It takes five to turn attention into revenue.",
    items: [
      { n: "01", title: "A converting site", body: "Fast, clear, action-driven. Every page has a goal and guides toward the click." },
      { n: "02", title: "Capture & booking", body: "Forms, appointments, online quotes: an interested visitor no longer leaves empty-handed." },
      { n: "03", title: "Automated follow-up", body: "Email and WhatsApp: confirmations, reminders, win-backs. The follow-up that brings people back." },
      { n: "04", title: "Local SEO", body: "Google profile, local keywords, reviews: you show up where your customers search." },
      { n: "05", title: "Acquisition", body: "Targeted ads when it makes sense, to prime the pump and speed up results." },
    ],
  },
  cases: {
    kicker: "Case studies",
    title: "We don't deliver websites. We fix sales problems.",
    sub: "Every project starts from a precise point where the brand was losing customers. Here is what we built, and what it changes.",
    visit: "See the live site",
    read: "Read the case study",
    changeLabel: "What it changes",
    featured: {
      name: "Ahukini Swimwear",
      slug: "ahukini",
      sector: "Convertible swimwear · Custom Shopify",
      title: "A product you understand by seeing it. A store built around that gesture.",
      body: "The skirt clips onto the swimsuit, and it becomes a dress. A strong concept, but impossible to explain in one line, sold as a three-piece set whose pieces don't always share a size. We designed the whole store around the transformation, from home page to cart, so shoppers get it in a second and order without hesitating.",
      points: [
        ["The concept in one gesture", "A Swimsuit / Dress switch on the home page: shoppers see the transformation before reading a word."],
        ["No more wrong sizes", "One size per piece, a 'You're buying the full set' recap before the cart, the size guide in a pop-up."],
        ["A cart that grows the order", "Free-shipping bar in the cart drawer, set by the brand without touching code. Verified reviews shown live."],
      ],
      url: "https://ahukini-swimwear.com/",
      domain: "ahukini-swimwear.com",
    },
    items: [
      { name: "Maya's Hair Products", slug: "mayas-hair", sector: "Hair care · e-commerce", image: "/projets/maya-hair.webp", url: "https://mayahairproducts.com/", result: "5.6x ROAS from the first month", summary: "Good products on a generic theme, and ads bought without knowing whether they paid. We rebuilt the store, then took over the Meta campaigns.", changes: ["Custom Shopify theme in the logo's colours", "Shop by hair concern from the home page", "Campaigns steered on new customers, not repeat buyers"] },
      { name: "Movaé Flow", slug: "movae-flow", sector: "Beauty salon · Normandy, France", image: "/projets/movae-flow.webp", url: "https://movaeflow.com/", result: "Booking, till and loyalty in one tool", summary: "Around fifty treatments with different durations, and no tool to book them. We built the full app, in production since June 2026.", changes: ["Bookings 24/7, even when the salon is closed", "No more double bookings or impossible slots", "Loyalty in Apple and Google Wallet, gift cards sold online"] },
      { name: "Auto Rent Moorea", sector: "Car rental · French Polynesia", image: "/projets/auto-rent-moorea.webp", url: "https://www.autorentmoorea.com/", result: "The booking site and the management tool, in place of Planyo", summary: "A car rental agency, from city cars to 9-seat minivans, that ran everything in Planyo. We built the site where customers book and pay their deposit, and the back office that runs the agency.", changes: ["Four-step online booking, documents uploaded from the confirmation email", "The whole fleet on an hourly view, overlaps flagged in red", "Contract signed on iPad at the counter, invoice built from the booking"] },
      { name: "Mystic Essence", slug: "mystic-essence", sector: "Artisan skincare & jewellery · e-commerce", image: "/projets/mystic-essence.webp", url: "https://mysticessence.com.au/", result: "Store rebuilt after a 10-point conversion audit", summary: "Products that sell through story and material, on a stock theme. The ad budget was spent before the store was ready to sell.", changes: ["Shopify theme reworked for the brand", "Product page and cart fixed: trust, payment, free shipping", "Ads refocused: content and retargeting before cold traffic"] },
      { name: "Baroude et Recettes", sector: "Artisan soap maker · Paris region", image: "/projets/baroude-et-recettes.webp", url: "https://baroudeetrecettes.fr/", result: "Shop, workshops and brand story in one place", summary: "A cold-process soap maker that sells online and runs soap-making workshops. We brought the shop and the brand's showcase together.", changes: ["Online shop", "Soap-making workshops up front", "Brand content: values, craft, advice"] },
    ],
  },
  method: {
    title: "The method",
    sub: "Eight steps, from audit to growth.",
    steps: [
      { n: "01", title: "Audit", body: "We analyse your presence and your numbers." },
      { n: "02", title: "Mockup", body: "You see your future site before a line of code is written." },
      { n: "03", title: "Development", body: "Fast, responsive site with no technical debt." },
      { n: "04", title: "Booking", body: "Appointments and capture built in." },
      { n: "05", title: "Local SEO", body: "Google profile, keywords, optimised structure." },
      { n: "06", title: "Launch", body: "Go-live, testing, and we show you how everything works." },
      { n: "07", title: "Acquisition", body: "Targeted ads to prime traffic." },
      { n: "08", title: "Follow-up", body: "We measure, adjust, and stay your point of contact." },
    ],
  },
  services: {
    kicker: "What we do",
    title: "Three families, one goal: getting your customers to act.",
    families: [
      {
        name: "Websites that get customers to act",
        body: "Not just a shop window: a site where customers book, rent, order or ask for a quote on their own, at any hour.",
        examples: ["Book a table or a treatment", "Rent a vehicle", "Order takeaway", "Ask for a quote"],
      },
      {
        name: "A clean online presence",
        body: "An up-to-date Google profile, and Instagram and Facebook links that lead to the right place, not a dead page.",
        examples: ["Hours, phone, photos up to date", "Bio link that opens booking", "Google reviews front and centre"],
      },
      {
        name: "Management tools",
        body: "Software that saves time: your bookings, vehicles, orders and customers in one place, no spreadsheets.",
        examples: ["Booking calendar", "Vehicle tracking", "A customer file you own", "Orders and invoices"],
      },
    ],
    note: "It's all yours: the site, the tool and your customer file. You can use it for your ads.",
    casesLink: "See our work",
  },
  offers: {
    kicker: "Our e-commerce offers",
    title: "Three precise projects, delivered in 10 days.",
    sub: "Set up in your tools (Shopify, Klaviyo, Brevo), in your brand's design. Every project is quoted after a 30-minute call, for your case.",
    delay: "Delivered in 10 days",
    badge: "Until 15 Dec",
    guaranteeLabel: "\"Pays for itself\" guarantee",
    tiers: [
      {
        name: "Holiday Pack",
        tagline: "Your automated emails, plus the 3 campaigns that make the end of the year.",
        features: ["Welcome (3 emails), abandoned cart (3), post-purchase (2)", "3 campaigns: Black Friday, Christmas, last minute", "In your brand's design, set up in your tool"],
        guarantee: true,
        featured: true,
      },
      {
        name: "Emails that sell",
        tagline: "The emails that recover carts and bring customers back, all year round.",
        features: ["Welcome (3 emails)", "Abandoned cart (3 emails)", "Post-purchase (2 emails)"],
        guarantee: true,
        featured: false,
      },
      {
        name: "Product page that converts",
        tagline: "The page where customers decide, rebuilt for mobile.",
        features: ["Mockup first: you approve before any code", "Trust, shipping and payment visible when it matters", "Buy button always within reach on mobile"],
        guarantee: false,
        featured: false,
      },
    ],
    guarantee: "If within 60 days your emails haven't brought in more than their price, we keep improving them for free until they do. Measured by the sales your tool attributes to them.",
    more: "And everything else a digital agency does: custom website, booking, local SEO, ads.",
    moreLink: "See the 5 pillars",
  },
  audit: {
    title: "Start with the free audit",
    body: "We go through your store like a customer: sign-up, abandoned cart, product page. You get what she received (or didn't), what makes her drop off, and a mockup of your product page, fixed.",
    chips: ["Within 48\u00A0h", "Free", "No commitment"],
  },
  closing: {
    title: "Your visitors add to cart. How many pay?",
    sub: "Book 30 minutes: we look at your store together and you leave with at least one fix to make, whether you work with us or not.",
    primary: "Book a 30-min call",
    secondary: "Take the diagnostic",
  },
  portal: {
    title: "My project",
    subtitle: "Enter the access code we sent you.",
    code: "Access code",
    submit: "Open my project",
    errors: {
      code: "This code does not match any project. Check it and try again.",
      locked: "Too many attempts. Try again in 15 minutes.",
      server: "Something went wrong on our side. Try again in a moment.",
      expired: "Your session has expired: enter your code again.",
      logout: "You are logged out.",
    },
    noAccountQ: "No code yet?",
    noAccountA: "Message us and we'll set up your access.",
    back: "← Back to site",
  },
  footer: {
    rights: "All rights reserved.",
    tagline: "The red thread between you and your customers.",
  },
} as const;

export const dictionaries = { fr, en };
export type Dict = typeof fr | typeof en;
