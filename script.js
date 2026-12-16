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

  // Formats a value as pounds with exactly two decimal places and comma
  // thousands separators (e.g. £1,234.56). Grouping is added by hand rather
  // than with Intl.NumberFormat so the output is identical in every browser.
  function formatGBP(value) {
    var fixed = Math.abs(value).toFixed(2);
    var parts = fixed.split('.');
    var grouped = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    return '\u00a3' + (value < 0 ? '-' : '') + grouped + '.' + parts[1];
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