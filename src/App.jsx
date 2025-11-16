// function App(){
//   return 'hello world';
// }
// export default App;




// ?? It has a div with two children parent 1 and 2 but i dont want the div to appear in root as child so the fragemnts will be used (empty tag)
// const App = () => {
//   return (
{/* <div>
     <div id="paparent1">
       <h1 id='child1'>Hello</h1>
       <h2 id='child2'>World</h2>
     </div>
     <div id="paparent2">  
       <h1 id='child3'>Hello</h1>
       <h2 id='child4'>World</h2>
     </div>
</div> */}
//   )
// }

// export default App

// ??Fragment example ,,, now the div will not be appeared as child of root but root with two children parent1 and 2 will be shown 
const App = () => {
  return (
 <>
     <div id="paparent1">
       <h1 id='child1'>Hello</h1>
       <h2 id='child2'>World</h2>
     </div>
     <div id="paparent2">  
       <h1 id='child3'>Hello</h1>
       <h2 id='child4'>World</h2>
     </div>
</> 
  )
}

export default App
