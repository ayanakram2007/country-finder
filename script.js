function findCountry() {
    let country = document.getElementById("countryInput").value;

    fetch("https://restcountries.com/v3.1/name/" + country)
        .then(response => response.json())
        .then(data => {
            let c = data[0];

            document.getElementById("result").innerHTML = `
        <img src="${c.flags.png}">
        <h3>${c.name.common}</h3>
        <p><b>Capital:</b> ${c.capital}</p>
        <p><b>Population:</b> ${c.population.toLocaleString()}</p>
        <p><b>Region:</b> ${c.region}</p>
      `;
        })
        .catch(() => {
            document.getElementById("result").innerHTML =
                "<p>Country not found </p>";
        });
}
