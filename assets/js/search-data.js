// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-bookshelf",
          title: "bookshelf",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "news-my-first-phd-paper-was-selected-as-a-research-spotlight-in-eos",
          title: 'My first PhD paper was selected as a Research Spotlight in EOS.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3/";
            },},{id: "news-attended-schmidt-futures-integration-across-models-and-observations-inmos-meeting-at-the-university-of-california-santa-barbara",
          title: 'Attended Schmidt Futures Integration Across Models and Observations (InMOS) meeting at the University...',
          description: "",
          section: "News",},{id: "news-our-pnas-paper-on-bubble-driven-gas-exchange-featured-by-princeton-mechanical-aerospace-engineering",
          title: 'Our PNAS paper on bubble-driven gas exchange featured by Princeton Mechanical + Aerospace...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-phd-thesis",
          title: 'I successfully defended my PhD thesis :)',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-",
          title: '',
          description: "",
          section: "News",},{id: "news-i-attended-a-symposium-in-hawaiʻi-what-is-my-life",
          title: 'I attended a symposium in Hawaiʻi. What is my life?',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_12/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
