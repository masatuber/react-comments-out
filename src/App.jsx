import { useEffect } from "react";

function App() {
  useEffect(() => {
const commentedCode = 
`
// "123"
`;


// コメントを除去
const activeCode = commentedCode.replace(/\/\/.*$/gm, "");
const num = Number(activeCode); 

console.log(typeof num);

console.log(num);

  }, []);

  return (
    <>
  <h1>コメントアウト解除 Demo
  </h1>
  
  </>
  );
}

export default App;
