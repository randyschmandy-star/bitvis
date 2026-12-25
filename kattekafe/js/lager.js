// Spillet lagres på enheten. Går det ikke å lagre, virker spillet likevel til siden lukkes.
const Lager = {
  les() { try { return JSON.parse(localStorage.getItem('kattekafe')); } catch { return null; } },
  skriv(s) { try { localStorage.setItem('kattekafe', JSON.stringify(s)); } catch { /* uten lagring */ } },
};
