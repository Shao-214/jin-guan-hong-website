const languageButton = document.querySelector('#language');
const navigation = document.querySelector('nav');
const logo = document.querySelector('.identity');
const translatedElements = Array.from(document.querySelectorAll('[data-en]'), element => ({
  element,
  chinese: element.textContent,
  english: element.dataset.en
}));

function setLanguage(language) {
  const english = language === 'en';
  document.documentElement.lang = language;
  document.title = english ? 'Jin Guan Hong Technology Co., Ltd.' : '金冠宏科技股份有限公司';
  navigation.setAttribute('aria-label', english ? 'Main navigation' : '主要導覽');
  logo.alt = english ? 'Jin Guan Hong Technology Co., Ltd. logo' : '金冠宏科技股份有限公司 Logo';
  languageButton.lang = english ? 'zh-Hant' : 'en';
  languageButton.textContent = english ? '繁體中文' : 'English';
  translatedElements.forEach(({ element, chinese, english: translation }) => {
    element.textContent = english ? translation : chinese;
  });
}

languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'en' ? 'zh-Hant' : 'en');
});
languageButton.hidden = false;

const inquiry = document.querySelector('#inquiry');
const emailLink = document.querySelector('.email');
inquiry.addEventListener('submit', event => {
  event.preventDefault();
  const details = new FormData(inquiry);
  const subject = encodeURIComponent(details.get('subject').trim());
  const message = details.get('message').trim().replace(/\r?\n/g, '\r\n');
  window.location.href = emailLink.getAttribute('href') + '?subject=' + subject +
    '&body=' + encodeURIComponent(message);
});
inquiry.hidden = false;


