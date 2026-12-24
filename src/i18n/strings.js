import menu from './shop/menu';
import common from './shop/common';
import home from './shop/home';
import shop from './shop/shop';
import categories from './shop/categories';
import cart from './shop/cart';
import orders from './shop/orders';
import account from './shop/account';
import about from './shop/about';
import help from './shop/help';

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
    ...help.en,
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
    ...help.bn,
  },
};

export default strings;
