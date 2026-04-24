// let url = "https://catfact.ninja/fact";

// async function getCatFacts() {
//   try {
//     // CALL FOR FIRST FACT
//     let res1 = await fetch(url);
//     let data1 = await res1.json();
//     console.log("data 1 : ", data1.fact);
//     // CALL FOR SECOND FACT
//     let res2 = await fetch(url);
//     let data2 = await res2.json();
//     console.log("data 2 : ", data2.fact);
//   } catch (error) {
//     console.log("ERROR - ", error);
//   }
// }
// getCatFacts();
// .then((res) => {
//   return res.json();
// })
// .then((data1) => {
//   console.log("data 1 : ", data1.fact);
//   return fetch(url);
// })
// .then((res) => {
//   return res.json();
// })
// .then((data2) => {
//   console.log("data 2 : ", data2.fact);
// })
// .catch((error) => {
//   console.log("ERROR", error);
// });

let btn = document.querySelector("button");
let url = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
  let link = await getImage();
  let img = document.querySelector("#result");
  img.setAttribute("src", link);
});

async function getImage() {
  try {
    let res = await axios.get(url);
    return res.data.message;
  } catch (error) {
    console.log("error", error);
    return "No Image Found";
  }
}

// const url = "https://icanhazdadjoke.com/";

// async function getJokes() {
//   try {
//     const config = { headers: { Accept: "application/json" } };
//     let res = await axios.get(url, config);
//     console.log(res.data.joke);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getJokes();
