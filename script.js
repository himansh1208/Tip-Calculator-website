(function () {
  'use strict';

  var billInput = document.getElementById('bill');
  var tipInput = document.getElementById('tip');
  var peopleInput = document.getElementById('people');

  var billError = document.getElementById('billError');
  var peopleError = document.getElementById('peopleError');

  var tipResult = document.getElementById('tipResult');
  var totalResult = document.getElementById('totalResult');
  var eachResult = document.getElementById('eachResult');

  var form = document.getElementById('tipForm');
  var quickTips = form.querySelectorAll('.quick-tips button');
  var resetButton = document.getElementById('resetButton');

  // The values the Reset button returns to.
  var DEFAULT_TIP = '10';
  var DEFAULT_PEOPLE = '1';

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

  // Shows a field's error message, or hides it when the text is empty.
  function setError(element, message) {
    element.textContent = message;
    element.hidden = message === '';
  }

  // Writes the same content to all three results at once, so an error state
  // can never leave stale numbers behind.
  function setResults(text) {
    tipResult.textContent = text;
    totalResult.textContent = text;
    eachResult.textContent = text;
  }

  // Highlights the quick-tip button matching the current tip and clears the
  // others, so the highlight follows typing, clicking and resetting alike.
  function highlightQuickTip(tipPercent) {
    Array.prototype.forEach.call(quickTips, function (button) {
      var isActive = parseFloat(button.getAttribute('data-tip')) === tipPercent;

      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function calculate() {
    var bill = readNumber(billInput);
    var tipPercent = readNumber(tipInput);
    var people = readNumber(peopleInput);

    highlightQuickTip(tipPercent);

    // A blank bill means nothing entered yet, so it reads as £0.00 rather than
    // an error; a blank people field falls back to the default of one person.
    var billInvalid = billInput.value.trim() !== '' && bill < 0;
    var peopleValue = peopleInput.value.trim() === '' ? 1 : people;
    var peopleInvalid = peopleValue < 1 || !Number.isInteger(peopleValue);

    setError(billError, billInvalid ? 'Enter a bill of 0 or more' : '');
    setError(peopleError, peopleInvalid ? 'Enter at least 1 person' : '');

    if (billInvalid || peopleInvalid) {
      setResults('-');
      return;
    }

    var tipAmount = bill * tipPercent / 100;
    var total = bill + tipAmount;
    var each = total / peopleValue;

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

  // One listener for the four quick tips: fill in the Tip (%) field and let
  // calculate() refresh the results and the highlight.
  form.addEventListener('click', function (event) {
    var button = event.target.closest('.quick-tips button');

    if (!button) {
      return;
    }

    tipInput.value = button.getAttribute('data-tip');
    calculate();
  });

  resetButton.addEventListener('click', function () {
    billInput.value = '';
    tipInput.value = DEFAULT_TIP;
    peopleInput.value = DEFAULT_PEOPLE;
    calculate();
  });

  calculate();
})();