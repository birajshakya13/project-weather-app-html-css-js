const apiKey ="d30ef5f91ba14d56b3173652261801";
let dataList = document.querySelector("#data-list");
let output = document.querySelector("#output");

async function getList(location) {
  if(location.length < 3) 
    return;

  let url = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${location}`;

  try{
    let response = await fetch(url);
    let locations = await response.json();

    dataList.innerHTML = "";

    locations.forEach(e => {
      let option = document.createElement("option");
      option.value = `${e.name}, ${e.country}`;
      dataList.appendChild(option);
    });

    let match = locations.find(e => `${e.name}, ${e.country}` === location);
    if(match){
      getData(location);
    }
  }catch(error){
    output.innerHTML = "Can't Find Location."
  }
}

async function getData(city) {

  let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  try{
    let response = await fetch(url);
    let data = await response.json();

    output.innerHTML = `
    <p>City: ${data.location.name}<p>
    <p>Tempreture: ${data.current.temp_c}°C<p>
    <p>Weather Description: ${data.current.condition.text}<p>
    <p><img src="${data.current.condition.icon}" alt="icon"><p>`
  }catch{
    output.innerHTML = "Can't find weather";
  }
}