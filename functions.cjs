const data = require('./data.cjs');
const cards = data.cards;

const functions = {
  getCard() {
    const cardIndex = functions.randomNumber(cards.length);
    const direction = functions.inverted();
    const text = functions.directionText(direction);

    return {
      card: cards[cardIndex],
      direction,
      text,
      cardIndex
    };
  },

  randomNumber(number) {
    return Math.floor(Math.random() * number);
  },

  inverted() {
    return Math.floor(Math.random() * 2) === 1 ? 0 : 1;
  },

  directionText(direction) {
    return direction === 0 ? '' : ', inverted';
  },

  cardByIndex(index) {
    return {
      card: cards[index],
      text: ''
    };
  }
};

module.exports = functions;