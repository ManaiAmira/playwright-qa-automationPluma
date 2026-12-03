export const keywordData = {
  validKeyword: {
    keyword: 'QA',
    country: 'Tunisia',
    language: 'Arabic'
  },

  anotherKeyword: {
    keyword: 'Software Testing',
    country: 'France',
    language: 'French'
  },

  emptyKeyword: {
    keyword: '',
    country: 'Tunisia',
    language: 'Arabic'
  },
};
export const loginTestData = {
  validUser: {
    email: process.env.TEST_EMAIL!,
    password: process.env.TEST_PASSWORD!
  },

  invalidUser: {
    email: 'invalid@example.com',
    password: 'qdoioiAA@',
  },

  emptyUser: {
    email: '',
    password: ''
  }
};