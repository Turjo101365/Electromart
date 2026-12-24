import menu from './shop/menu';
import common from './shop/common';
import home from './shop/home';
import shop from './shop/shop';
import categories from './shop/categories';
import cart from './shop/cart';
import orders from './shop/orders';
import account from './shop/account';
import about from './shop/about';

// UI text in English (en) and Bangla (bn). Use {name} placeholders for values.
const strings = {
  en: {
    ...menu.en,
    ...common.en,
    ...home.en,
    ...shop.en,
    ...categories.en,
    ...cart.en,
    ...orders.en,
    ...account.en,
    ...about.en,
    // faq / policy / 404
    'faq.title': 'Frequently Asked Questions',
    'faq.sub': 'Quick answers about orders, payments, delivery and returns.',
    'faq.still': 'Still have questions?',
    'faq.stillSub': 'Our support team is happy to help.',
    'faq.contact': 'Contact Support',
    'pol.updated': 'Last updated: {date}',
    'pol.onPage': 'On this page',
    'pol.questions': 'Questions? Contact us anytime.',
    'nf.title': 'Page not found',
    'nf.text': "Sorry, the page you're looking for doesn't exist or has been moved.",
    'nf.home': 'Go Home',
    'nf.browse': 'Browse Products',
  },

  bn: {
    ...menu.bn,
    ...common.bn,
    ...home.bn,
    ...shop.bn,
    ...categories.bn,
    ...cart.bn,
    ...orders.bn,
    ...account.bn,
    ...about.bn,
    'faq.title': 'সাধারণ জিজ্ঞাসা',
    'faq.sub': 'অর্ডার, পেমেন্ট, ডেলিভারি ও রিটার্ন নিয়ে দ্রুত উত্তর।',
    'faq.still': 'আরও প্রশ্ন আছে?',
    'faq.stillSub': 'আমাদের সাপোর্ট টিম সাহায্য করতে প্রস্তুত।',
    'faq.contact': 'সাপোর্টে যোগাযোগ',
    'pol.updated': 'সর্বশেষ আপডেট: {date}',
    'pol.onPage': 'এই পাতায়',
    'pol.questions': 'কোনো প্রশ্ন? যেকোনো সময় যোগাযোগ করুন।',
    'nf.title': 'পাতাটি খুঁজে পাওয়া যায়নি',
    'nf.text': 'দুঃখিত, আপনি যে পাতাটি খুঁজছেন সেটি নেই অথবা সরিয়ে ফেলা হয়েছে।',
    'nf.home': 'হোমে যান',
    'nf.browse': 'পণ্য দেখুন',
  },
};

export default strings;
