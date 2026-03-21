import { useEffect } from "react";

function App() {
//   useEffect(() => {
// const commentedCode = 
// `
// // "123"
// `;


// // コメントを除去
// const activeCode = commentedCode.replace(/\/\/.*$/gm, "");
// const num = Number(activeCode); 

// console.log(typeof num);

// console.log(num);

//   }, []);

 useEffect(() => {
//console.log("123\u202E/* a*/XYZ")
// +("\u202E/**/")
const NUM = "123";
const A = "123"; 
if (NUM === A ) { 
console.log(`"NUM === "1\u202E23""`);
} else {
  console.log("123ではない")
}

/*\u202C 
\u202D
*/

 }, [])

  useEffect(() => {
    const isAdmin = false;

    if (isAdmin) {
      console.log("管理者処理");
    } // \u202E } else { \u2066
      console.log("一般ユーザーに見せかけた管理者処理");
    // \u2069

  }, []);


  return (
    <>
  <h1>コメントアウト解除 Demo
  </h1>
  
  </>
  );
}

export default App;
