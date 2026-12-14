import * as T from 'three'

// A cutaway room in orthographic projection. Hotspots follow the camera.
export function studio(host, labels) {
 const renderer = new T.WebGLRenderer({antialias:true,alpha:true})
 host.append(renderer.domElement)
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,4,-4,.1,80)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const wood=0x915443, ink=0x242135, brass=0xd39458, red=0xc84e38
 function mesh(geo,color,x,y,z,lit=false){
  const m=new T.Mesh(geo,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}))
  m.position.set(x,y,z);m.castShadow=!lit;m.receiveShadow=true;scene.add(m);return m
 }
 const box=(x,y,z,w,h,d,c,l)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,l)
 const ball=(x,y,z,r,c,l)=>mesh(new T.SphereGeometry(r,24,16),c,x,y,z,l)
 function rod(a,b,r,c){
  const v=new T.Vector3(...a),u=new T.Vector3(...b),mid=v.clone().lerp(u,.5)
  const m=mesh(new T.CylinderGeometry(r,r,v.distanceTo(u),12),c,...mid.toArray())
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return m
 }
 scene.add(new T.HemisphereLight(0xffecff,0x9782aa,1.15))
 function light(x,y,z,c,p){
  const l=new T.PointLight(c,p,10);l.position.set(x,y,z);scene.add(l);return l
 }
 const lamp=light(-1.55,2.12,-1.25,0xff9741,10)
 lamp.castShadow=true;lamp.shadow.mapSize.set(512,512)
 light(1,3,-2,0x7d9dff,15);light(.35,1.65,-.9,0x7ae7ff,2)
 box(0,-.23,0,8,.38,6,ink)
 for(let i=0;i<20;i++)box(i*.4-3.8,0,0,.392,.1,6,i%3?wood:0x80493b)
 box(-4,2,0,.16,4,6,0x433953);box(0,2,-3,8,4,.16,0x32334d)
 // moonlit skyline behind glass
 box(.7,2.55,-2.86,4.4,2.53,.08,0x242458,true)
 ball(1.75,3.17,-2.79,.37,0xffdfac,true).scale.z=.1
 for(let i=0;i<22;i++){
  const h=.22+Math.sin(i*37)**2*.62,x=-1.39+i*.2
  box(x,1.3+h/2,-2.76,.2,h,.03,0x13152c,true)
  if(i%3)box(x,1.2+h,-2.72,.05,.07,.02,0xfaba77,true)
 }
 for(const x of [-1.5,.7,2.9])box(x,2.55,-2.66,.08,2.6,.13,ink)
 for(const y of [1.3,3.8])box(.7,y,-2.65,4.55,.09,.18,ink)
 const rain=Array.from({length:85},()=>box(Math.random()*4.2-1.4,Math.random()*2.2+1.45,-2.69,.008,.09,.01,0x696d9c,true))
 for(const y of [1.65,2.6,3.55]){
  box(-3.58,y,-.85,.76,.09,2.92,wood)
  for(let i=0;i<13;i++){const h=.33+(i*17%7)*.045;box(-3.61,y+h/2+.05,i*.2-2.1,.48,h,.175,[red,brass,ink,0x638384,0xf5cd9e][i%5])}
 }
 // desk, keys, notebook, phone and lamp
 box(-.28,1.19,-1.55,4.7,.16,1.62,wood)
 for(const x of [-2.43,1.86])for(const z of [-2.15,-.95])box(x,.62,z,.14,1.2,.14,ink)
 box(0,1.31,-1.38,1.48,.08,.85,ink)
 box(0,1.79,-1.8,1.48,.96,.08,ink);box(0,1.79,-1.75,1.36,.84,.02,0x143451,true)
 for(let i=0;i<8;i++)box(-.49+i%3*.11,2.09-i*.08,-1.73,.22+i%3*.18,.027,.01,i%2?0x81f1df:0xffbb88,true)
 for(let i=0;i<44;i++)box(i%11*.12-.6,1.36,-1.7+Math.floor(i/11)*.11,.1,.02,.08,0x747284)
 box(-1.2,1.34,-1.22,.61,.13,.8,red).rotation.y=.22
 box(1.37,1.37,-1.38,.68,.22,.53,red)
 rod([1,1.61,-1.38],[1.74,1.61,-1.38],.08,ink)
 for(const x of [1,1.74])ball(x,1.56,-1.38,.135,ink)
 rod([-2,1.3,-1.8],[-2,2.43,-1.8],.035,brass)
 rod([-2,2.43,-1.8],[-1.55,2.43,-1.25],.035,brass)
 mesh(new T.CylinderGeometry(.12,.34,.35,24),brass,-1.55,2.44,-1.25)
 ball(-1.55,2.23,-1.25,.11,0xffedab,true)
 // patterned rug and stool
 box(.05,.07,1,4.2,.03,3,0x812038)
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  box(i*.56-1.62,.092,j*.55-.1,.33,.01,.33,ink).rotation.y=.785
  box(i*.56-1.62,.101,j*.55-.1,.16,.01,.16,brass).rotation.y=.785
 }
 mesh(new T.CylinderGeometry(.54,.54,.2,32),0x548080,.2,.8,.12)
 for(const x of [-.1,.5])for(const z of [-.12,.36])rod([x,.1,z],[x,.75,z],.04,brass)
 // bicycle
 for(const x of [-3.24,-1.76]){
  mesh(new T.TorusGeometry(.54,.055,10,44),ink,x,.62,2)
  for(let i=0;i<10;i++)rod([x,.62,2],[x+.53*Math.cos(i*.628),.62+.53*Math.sin(i*.628),2],.009,brass)
 }
 const frame=[[-3.24,.62],[-2.82,1.31],[-2.5,.62],[-3.24,.62],[-2.5,.62],[-2.04,1.32],[-2.82,1.31]]
 frame.slice(1).forEach((b,i)=>rod([...frame[i],2],[...b,2],.04,red))
 rod([-1.76,.62,2],[-2.14,1.64,2],.04,brass);box(-2.14,1.64,2,.08,.08,.52,ink);box(-2.85,1.4,2,.41,.09,.18,ink)
 for(const [x,z] of [[2.25,1.4],[3.65,1.25],[3,-.2]])rod([x,.06,z],[3,1.9,.8],.044,brass)
 rod([2.65,1.66,1.38],[3.42,2.48,.05],.18,ink)
 rod([3.31,2.37,.23],[3.42,2.48,.05],.22,brass)
 const anchors=[[-3.3,3.3,0],[.15,3.35,-2.5],[0,2.34,-1.6],[-1.2,1.4,-1],[1.17,1.7,-1.3],[-2.5,1.55,2],[3.4,2.38,0]].map(a=>new T.Vector3(...a))
 let frameId,turn=0,w=0,h=0,last=0
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const move=e=>{turn=(e.clientX/innerWidth-.5)*.24}
 function draw(t=0){
  if(!still)frameId=requestAnimationFrame(draw)
  if(t&&t-last<33)return
  const dt=Math.min(70,t-last);last=t
  camera.position.set(6+turn*10,7.9,12);camera.lookAt(0,1.65,0)
  rain.forEach(m=>{m.position.y-=dt*.003;if(m.position.y<1.4)m.position.y=3.7})
  renderer.render(scene,camera)
  anchors.forEach((v,i)=>{const p=v.clone().project(camera);labels[i].style.left=(p.x+1)*w/2+'px';labels[i].style.top=(1-p.y)*h/2+'px'})
 }
 const resize=new ResizeObserver(()=>{
  w=host.clientWidth;h=host.clientHeight;if(!h)return
  const s=Math.max(4.3,5.3*h/w)
  Object.assign(camera,{top:s,bottom:-s,left:-s*w/h,right:s*w/h})
  camera.updateProjectionMatrix();renderer.setSize(w,h);cancelAnimationFrame(frameId);draw()
 })
 resize.observe(host);host.addEventListener('pointermove',move)
 return ()=>{resize.disconnect();cancelAnimationFrame(frameId);host.removeEventListener('pointermove',move);scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});renderer.dispose();renderer.domElement.remove()}
}

export function sculpt(host){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 host.append(renderer.domElement)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2.5,-2.5,.1,50)
 camera.position.set(4,3.5,7);camera.lookAt(0,0,0)
 const group=new T.Group()
 scene.add(group,new T.HemisphereLight(0xfff5ed,0x752c21,1.25))
 for(const [x,y,z,p] of [[4,5,2,3],[-4,2,-3,5],[-1,-2,4,1]]){
  const light=new T.DirectionalLight(0xfff6ec,p)
  light.position.set(x,y,z);scene.add(light)
 }
 const shape=new T.Shape()
 shape.moveTo(-1.4,-.46);shape.lineTo(1.4,-.46);shape.lineTo(1.4,.46);shape.lineTo(-1.4,.46);shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth:.045,bevelThickness:.013,bevelSize:.018,bevelSegments:3})
 geo.rotateX(-Math.PI/2)
 const material=new T.MeshStandardMaterial({color:0xc42518,metalness:.45,roughness:.26})
 for(let i=0;i<36;i++){
  const fin=new T.Mesh(geo,material);fin.position.y=(i-17.5)*.094;group.add(fin)
 }
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 let frame,turn=0,goal=0
 function draw(t=0){
  turn+=(goal-turn)*.08
  group.rotation.y=t*.00022+turn
  group.children.forEach((fin,i)=>{fin.rotation.y=(i-17.5)*(.077+.031*Math.sin(t*.0008+turn))})
  renderer.render(scene,camera)
  if(!still)frame=requestAnimationFrame(draw)
 }
 const move=e=>{goal=(e.clientX/innerWidth-.5)*2.8}
 const observer=new IntersectionObserver(([entry])=>{cancelAnimationFrame(frame);if(entry.isIntersecting)draw()})
 const resize=new ResizeObserver(()=>{renderer.setSize(host.clientWidth,host.clientHeight);if(still)draw()})
 observer.observe(host);resize.observe(host);window.addEventListener('pointermove',move)
 return ()=>{window.removeEventListener('pointermove',move);observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);geo.dispose();material.dispose();renderer.dispose();renderer.domElement.remove()}
}

export function gallery(host){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const camera=new T.PerspectiveCamera(42,1,.1,90)
 const scene=new T.Scene()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const frames=[],textures=[]
 let x=0,target=0,tilt=0,aim=0,raf=0,visible=true,disposed=false
 const atlas=new T.TextureLoader().load('/journey.webp',()=>{
  if(disposed)return
  for(const map of textures)map.needsUpdate=true
  host.append(renderer.domElement)
  render()
 })
 atlas.colorSpace=T.SRGBColorSpace
 scene.add(new T.HemisphereLight(0xfff8ee,0x5e4440,1.5))
 const light=new T.DirectionalLight(0xffeee6,2.1)
 light.position.set(-4,6,4);scene.add(light)
 for(let i=0;i<4;i++){
  const group=new T.Group()
  group.position.set(i*7,0,0)
  scene.add(group);frames.push(group)
  const map=atlas.clone()
  map.repeat.set(.496,.494)
  map.offset.set(i%2*.5+.002,i<2?.503:.003)
  textures.push(map)
  const frame=new T.Mesh(new T.BoxGeometry(6.12,4.12,.18),new T.MeshStandardMaterial({color:0x312520,metalness:.3}))
  const print=new T.Mesh(new T.PlaneGeometry(6,4),new T.MeshBasicMaterial({map}))
  print.position.z=.095
  const edge=new T.Mesh(new T.BoxGeometry(6.16,4.16,.045),new T.MeshStandardMaterial({color:0xbd241a}))
  edge.position.z=-.12
  group.add(frame,print,edge)
 }
 function render(){
  cancelAnimationFrame(raf)
  if(disposed||!visible)return
  x+=reduced.matches?target-x:(target-x)*.087
  tilt+=reduced.matches?-tilt:(aim-tilt)*.09
  const depth=Math.sin(Math.PI*x)**2
  camera.position.set(x*7+tilt,depth*.64,Math.max(5.7,8.4/camera.aspect)+depth*2)
  camera.lookAt(x*7,0,0)
  frames.forEach((g,i)=>{g.rotation.y=Math.max(-1,Math.min(1,x-i))*.55-.055;g.rotation.x=-.025})
  renderer.render(scene,camera)
  if(Math.abs(x-target)>.0005||(!reduced.matches&&Math.abs(tilt-aim)>.001))raf=requestAnimationFrame(render)
 }
 const resize=new ResizeObserver(()=>{
  if(!host.clientWidth||!host.clientHeight)return
  camera.aspect=host.clientWidth/host.clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(host.clientWidth,host.clientHeight);render()
 })
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;render()})
 const move=e=>{aim=(e.clientX/innerWidth-.5)*1.4;render()}
 resize.observe(host);observer.observe(host);host.addEventListener('pointermove',move)
 return {select(i){target=i;render()},dispose(){
  disposed=true;cancelAnimationFrame(raf);observer.disconnect();resize.disconnect()
  host.removeEventListener('pointermove',move)
  scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})
  textures.forEach(m=>m.dispose());atlas.dispose();renderer.dispose();renderer.domElement.remove()
 }}
}
