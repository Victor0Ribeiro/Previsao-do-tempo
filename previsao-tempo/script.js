const key = "22201c55ebe0f34bcd3393df33c7f9a5";

function printData(dados) {
    if (dados.cod === 200) {
        const temperaturaC = (dados.main.temp - 273.15).toFixed(1);
        const descricao = dados.weather[0].description;
        const nomeCidade = dados.name;
        const umidade = dados.main.humidity;
        const icone = dados.weather[0].icon;

        document.querySelector(".city").textContent = `Tempo em: ${nomeCidade}`;
        document.querySelector(".temperature").textContent = `Temperatura: ${temperaturaC} °C`;
        document.querySelector(".weather").textContent = `Situação: ${descricao}`;
        document.querySelector(".umidade").textContent = `Umidade: ${umidade}%`;
        document.querySelector(".condition").src = `https://openweathermap.org/img/wn/${icone}@2x.png`;
        document.querySelector(".condition").alt = descricao;
    } else {
        alert(`Erro: ${dados.message}`);
    }
}

async function buscarCidade(cidade) {
    const dados = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br`
    ).then(response => response.json());

    printData(dados);
}

function onClickDepois() {
    const input = document.querySelector(".input-city").value.trim();
    if (input) {
        buscarCidade(input);
    } else {
        alert("Por favor, digite uma cidade.");
    }
}
