(function () {
  'use strict';

  var billInput = document.getElementById('bill');
  var tipInput = document.getElementById('tip');
  var peopleInput = document.getElementById('people');

  var tipResult = document.getElementById('tipResult');
  var totalResult = document.getElementById('totalResult');
  var eachResult = document.getElementById('eachResult');

  var form = document.getElementById('tipForm');

  // Reads a number input, treating an empty or invalid value as 0 so the
  // results never show NaN.
  function readNumber(input) {
    var value = parseFloat(input.value);
    return isNaN(value) ? 0 : value;
  }

  function formatGBP(value) {
    return '\u00a3' + value.toFixed(2);
  }

  function calculate() {
    var bill = readNumber(billInput);
    var tipPercent = readNumber(tipInput);
    var people = readNumber(peopleInput);

    if (people < 1) {
      people = 1;
    }

    var tipAmount = bill * tipPercent / 100;
    var total = bill + tipAmount;
    var each = total / people;

    tipResult.textContent = formatGBP(tipAmount);
    totalResult.textContent = formatGBP(total);
    eachResult.textContent = formatGBP(each);
  }

  [billInput, tipInput, peopleInput].forEach(function (input) {
    input.addEventListener('input', calculate);
  });

  // Pressing Enter must not reload the page.
  form.addEventListener('submit', function (event) {
    event.preventDefault();
  });

  calculate();
})();