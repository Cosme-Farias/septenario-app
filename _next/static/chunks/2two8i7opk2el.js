(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,56555,a=>{var b=a.i(6631);let c=["saturn","jupiter","mars","sun","venus","mercury","moon"],d=["sun","moon","mars","mercury","jupiter","venus","saturn"];function e(a,b,d,e){let f=(b.getTime()-a.getTime())/12;return Array.from({length:12},(g,h)=>({number:h+1,period:d,ruler:c[(e+h)%7],start:new Date(a.getTime()+h*f),end:11===h?b:new Date(a.getTime()+(h+1)*f)}))}function f(a,f){var g,h;let i=new b.u(f.latitude,f.longitude,0),j=b.J(b.F.Sun,i,1,a,-2);if(!j)return null;let k=b.J(b.F.Sun,i,-1,j,2);if(!k)return null;let l=b.J(b.F.Sun,i,1,k,2);if(!l)return null;let m=d[g=j.date,h=f.longitude,new Date(g.getTime()+h/15*36e5).getUTCDay()],n=c.indexOf(m);return{ruler:m,sunrise:j.date,sunset:k.date,nextSunrise:l.date,hours:[...e(j.date,k.date,"day",n),...e(k.date,l.date,"night",n+12)]}}a.s(["M",0,d,"c",0,function(a,b){let c=f(a,b);if(!c)return null;let d=a.getTime(),e=c.hours.findIndex(a=>d>=a.start.getTime()&&d<a.end.getTime());if(e<0)return null;let g=c.hours[e+1]??null;return g||(g=f(new Date(c.nextSunrise.getTime()+6e4),b)?.hours[0]??null),{day:c,current:c.hours[e],next:g}},"f",0,f,"r",0,c])},30607,a=>{var b=a.i(14294);a.s(["f",0,function({title:a,children:c}){return(0,b.jsxs)("section",{className:"stack",style:{gap:8},children:[(0,b.jsx)("h2",{className:"h2",children:a}),c]})}])},63152,a=>{var b=a.i(14294),c=a.i(53913),d=a.i(20653);let e=[{name:"Cormorant Garamond",copyright:"Copyright 2015 the Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)"},{name:"Inter",copyright:"Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)"}],f=`-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.`;var g=a.i(31241),h=a.i(27332),i=a.i(7440),j=a.i(94594),k=a.i(6140),l=a.i(12906),m=a.i(89061);let n="septenario/privacy",o=(0,k.create)()((0,l.persist)(a=>({shareDiagnostics:!0,hydrated:!1,setShareDiagnostics:b=>a({shareDiagnostics:b})}),{name:n,version:1,storage:(0,m.M)(),migrate:(0,m.p)(n,1),skipHydration:!1,partialize:a=>({shareDiagnostics:a.shareDiagnostics}),merge:(a,b)=>{let c=a?.shareDiagnostics;return null!=c&&"boolean"!=typeof c&&console.warn(`[${n}] Preferencia de privacidad inv\xe1lida: se usa la de f\xe1brica.`),{...b,shareDiagnostics:"boolean"==typeof c?c:b.shareDiagnostics}},onRehydrateStorage:()=>()=>{o.setState({hydrated:!0})}}));var p=a.i(74764);a.i(75127);var q=a.i(56555);let r="astro-core/reminders",s=(0,k.create)()((0,l.persist)(a=>({rulers:[],lastSync:null,hydrated:!1,toggleRuler:b=>a(a=>({rulers:a.rulers.includes(b)?a.rulers.filter(a=>a!==b):q.r.filter(c=>c===b||a.rulers.includes(c))})),setLastSync:b=>a({lastSync:b})}),{name:r,version:1,storage:(0,m.M)(),migrate:(0,m.p)(r,1),skipHydration:!1,partialize:a=>({rulers:a.rulers}),merge:(a,b)=>{let c=a?.rulers;return null==c||Array.isArray(c)||console.warn(`[${r}] Avisos guardados inv\xe1lidos: se descartan.`),{...b,rulers:Array.isArray(c)?q.r.filter(a=>c.includes(a)):[]}},onRehydrateStorage:()=>()=>{s.setState({hydrated:!0})}}));var t=a.i(13662),u=a.i(80270),v=a.i(33562),w=a.i(67730),x=a.i(30607),y=a.i(83418);a.s(["AboutScreen",0,function(){let a=(0,c.useRouter)(),k=(0,u.P)(a=>null!==a.token);return(0,b.jsxs)("div",{className:"stack",children:[(0,b.jsx)(v.l,{href:"/perfil",children:"Perfil"}),(0,b.jsx)("h1",{className:"title",children:"Acerca de"}),(0,b.jsxs)("div",{className:"columns",children:[(0,b.jsxs)("div",{className:"stack",children:[(0,b.jsxs)(x.f,{title:"Septenario",children:[(0,b.jsx)("p",{className:"muted",children:"Los siete planetas, hora por hora: tu carta natal, las horas planetarias de cada día y los tránsitos que tocan tu carta, según la tradición hermética."}),(0,b.jsx)("p",{className:"card small",children:d.$})]}),(0,b.jsx)(x.f,{title:"Tu privacidad",children:(0,b.jsxs)("div",{className:"card small muted",children:[(0,b.jsx)("p",{children:"Tu nombre, tus datos de nacimiento, tus cartas y tu ciudad se guardan en este navegador. Si borrás los datos del sitio o usás una ventana privada, se pierden. No hace falta cuenta."}),g.f&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("p",{children:"Si tenés cuenta, podés elegir que tu carta y las que guardaste estén también ahí, para recuperarlas en otro dispositivo. Se prende, se apaga y se borra en Perfil › Tu cuenta."}),(0,b.jsx)("p",{children:"Las lecturas con IA son aparte y opcionales. Al pedir una se mandan tu pregunta y tu carta en signos, casas y aspectos (o la figura geomántica) a nuestro servidor y a Anthropic, que hace la IA. El servidor no guarda tu email, tu pregunta ni la respuesta."}),(0,b.jsx)("p",{children:"Al ingresar, el servidor deja una cookie con tu sesión, que se borra al cerrarla. Es la única que usamos."})]}),(0,b.jsx)("p",{children:"En la web no hay estadísticas de uso ni reportes automáticos de errores."}),(0,b.jsx)("a",{className:"bold",href:d.c,target:"_blank",rel:"noreferrer",children:"Leer la política de privacidad"})]})}),d.V&&(0,b.jsx)(x.f,{title:"Contacto",children:(0,b.jsxs)("p",{className:"muted",children:["¿Encontraste un error, tenés una idea o querés que borremos algo? Escribinos a"," ",(0,b.jsx)("a",{href:`mailto:${d.V}?subject=Septenario`,children:d.V}),"."]})})]}),(0,b.jsxs)("div",{className:"stack",children:[(0,b.jsxs)(x.f,{title:"Tus datos",children:[(0,b.jsx)("p",{className:"small muted",children:"Borra de este navegador tu perfil, tu ciudad y las cartas guardadas, y vuelve a empezar desde la bienvenida."}),(0,b.jsx)(v.K,{variant:"danger",onClick:async()=>{if(await (0,w.confirmAction)({title:"Borrar todos tus datos",message:"Se borran de este navegador tu perfil, tu ciudad y las cartas guardadas."+(k?" También se borra tu cuenta, con las cartas que tenga guardadas y las consultas que te queden.":"")+" No se puede deshacer.",confirmLabel:"Borrar todo",destructive:!0})){if(k)try{await (0,h.X)()}catch(b){let a=b instanceof h.a?b.message:"Algo falló.";return(0,y.showToast)(`No se pudo borrar tu cuenta y no se borr\xf3 nada. ${a}`)}(0,u.j)(),p.F.setState({profile:null,residence:null}),t.h.setState({charts:[]}),s.setState({rulers:[]}),i.f.getState().clear(),j.s.getState().reset(),o.getState().shareDiagnostics,a.push("/"),(0,y.showToast)("Se borraron tus datos")}},children:"Borrar todos mis datos"})]}),(0,b.jsx)(x.f,{title:"Créditos y licencias",children:(0,b.jsxs)("div",{className:"card small muted",children:[(0,b.jsx)("p",{children:"Datos de ciudades: GeoNames (geonames.org), licencia CC BY 4.0."}),(0,b.jsx)("p",{children:"Posiciones de los planetas: Astronomy Engine, de Don Cross, licencia MIT."}),e.map(a=>(0,b.jsxs)("p",{children:["Tipografía ",a.name,". ",a.copyright,". SIL Open Font License 1.1."]},a.name)),(0,b.jsxs)("details",{children:[(0,b.jsx)("summary",{className:"bold accent",style:{cursor:"pointer"},children:"Licencia de las tipografías"}),(0,b.jsx)("p",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:"18px",marginTop:12},children:f})]})]})})]})]})]})}],63152)}]);})()