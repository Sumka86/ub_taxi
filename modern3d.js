/* UB TAXI v1.5: optional Three.js PBR renderer. Legacy renderer remains available. */
async function boot(){
 let renderer,layer;
 try{
 const THREE=await import('three');
 const legacy=document.getElementById('city3d');layer=document.createElement('canvas');layer.id='modern3d';layer.style.display='none';legacy.after(layer);
 renderer=new THREE.WebGLRenderer({canvas:layer,antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(78,1,.008,15);scene.fog=new THREE.FogExp2(0xc6def0,.25);
 const hemi=new THREE.HemisphereLight(0xe6f6ff,0x95a07b,2.15),sun=new THREE.DirectionalLight(0xffefd6,2.1);scene.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:.1,far:5});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0005;sun.shadow.normalBias=.003;
 const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0,side:THREE.DoubleSide});const world=new THREE.Mesh(new THREE.BufferGeometry(),mat),moving=new THREE.Mesh(new THREE.BufferGeometry(),mat);world.castShadow=true;world.receiveShadow=true;moving.castShadow=true;moving.receiveShadow=true;scene.add(world,moving);const structures=new THREE.Group();scene.add(structures);
 let staticRef=null,lastW=0,lastH=0,lastDpr=0;
 function geometry(data){const count=data.length/6,positions=new Float32Array(count*3),colors=new Float32Array(count*3);for(let i=0;i<count;i++){for(let k=0;k<3;k++){positions[i*3+k]=data[i*6+k];let v=Math.max(0,Math.min(1,data[i*6+3+k]));colors[i*3+k]=v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('color',new THREE.BufferAttribute(colors,3));geo.computeVertexNormals();return geo;}
 function replace(mesh,data){const prev=mesh.geometry;mesh.geometry=geometry(data);prev.dispose();}
 window.UBModern={ready:true,hasLot:()=>false,disable(){this.ready=false;layer.style.display='none';legacy.style.visibility='';renderer.dispose();},render({staticData,dynamicData,eye,target,p,sky,light,w,h,dpr,focal,lots,low}){if(staticRef!==staticData){replace(world,staticData);staticRef=staticData;}replace(moving,dynamicData);let px=Math.min(dpr,low?1:1.5);if(w!==lastW||h!==lastH||px!==lastDpr){renderer.setPixelRatio(px);renderer.setSize(w,h,false);lastW=w;lastH=h;lastDpr=px;}camera.aspect=w/h;camera.fov=2*Math.atan(1/focal)*180/Math.PI;camera.updateProjectionMatrix();camera.position.set(...eye);camera.lookAt(...target);let color=new THREE.Color().setRGB(...sky,THREE.SRGBColorSpace);scene.background=color;scene.fog.color.copy(color);hemi.intensity=1.7*light;sun.intensity=2.4*light;sun.position.set(p.x-.9,1.8,p.y-.7);sun.target.position.set(p.x,0,p.y);renderer.shadowMap.enabled=!low;renderer.render(scene,camera);layer.style.display='';legacy.style.visibility='hidden';}};
 layer.addEventListener('webglcontextlost',e=>{e.preventDefault();window.UBModern.disable();});
 }catch(e){if(layer)layer.remove();renderer?.dispose();console.info('UB TAXI: legacy 3D fallback',e.message);}
}
boot();
