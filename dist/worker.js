const region = new URL(self.location.href).searchParams.get('region');
importScripts(region === 'JP' ? 'data-jp.js?v=20261202' : 'data.js?v=20261202', 'solver.js?v=20261205');
onmessage=({data})=>{try{postMessage({result:BondSolver.solve(FGO_DATA,data,n=>postMessage({progress:n}))})}catch(e){postMessage({error:e.message})}};
