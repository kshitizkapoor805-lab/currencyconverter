function convertCurrency() {

    let amount = parseFloat(document.getElementById("amount").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("result").innerHTML =
        "Please enter a valid amount.";
        return;
    }

    let rates = {
        USD: 1,
        INR: 86,
        EUR: 0.85
    };

    let usdAmount = amount / rates[from];
    let converted = usdAmount * rates[to];

    document.getElementById("result").innerHTML =
        amount + " " + from + " = " +
        converted.toFixed(2) + " " + to;
}