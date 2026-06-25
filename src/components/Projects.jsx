import { useEffect, useRef, useState } from 'react'

function useVisible() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )

    if (ref.current) obs.observe(ref.current)

    return () => obs.disconnect()
  }, [])

  return [ref, visible]
}


const projects = [
  {
    title: 'ADS Mail',
    subtitle: 'Mail Management System',
    desc:
      'A full-stack mail application built with Angular. Includes authentication, reusable components, API integration, reactive forms and dynamic email workflows.',
    tags: [
      'Angular 16+',
      'TypeScript',
      'REST API',
      'RxJS',
      'SCSS'
    ],

    emoji: '📧',
    color: '#a855f7',

    demo:
      'https://adsmailpro.com/app/mail',

    code:
      'https://github.com/nasreenaslamji',

    highlights: [
      'Component Architecture',
      'API Integration',
      'Authentication',
      'Responsive UI'
    ]
  },


  {
    title: 'Expense Tracker',
    subtitle: 'Analytics Dashboard',
    desc:
      'A modern expense tracking dashboard with charts, forms, and responsive design using Angular standalone components.',
    
    tags:[
      'Angular',
      'TypeScript',
      'Chart.js',
      'Bootstrap'
    ],

    emoji:'📊',
    color:'#ec4899',

    demo:
      'https://your-link.com',

    code:
      'https://github.com/nasreenaslamji',

    highlights:[
      'Charts',
      'Standalone Components',
      'Forms',
      'Mobile UI'
    ]
  }
]


export default function Projects(){

const [ref,visible]=useVisible()


return(

<section id="projects" ref={ref}
style={{
position:'relative',
overflow:'hidden'
}}>


{/* floating glow */}

<div
style={{
position:'absolute',
width:'300px',
height:'300px',
background:'radial-gradient(circle,#a855f733,transparent)',
borderRadius:'50%',
top:'0',
right:'0',
animation:'float 5s infinite'
}}
/>



<div
style={{
opacity:visible?1:0,
transform:visible?'translateY(0)':'translateY(50px)',
transition:'1s'
}}
>


<div style={{
display:'flex',
alignItems:'center',
gap:'15px',
marginBottom:'10px'
}}>

<div style={{
width:'45px',
height:'3px',
background:'linear-gradient(90deg,#a855f7,#ec4899)'
}}/>

<h2 style={{
fontSize:'2.4rem',
fontWeight:900,
color:'#fff'
}}>
My 
<span style={{
background:'linear-gradient(90deg,#a855f7,#ec4899)',
WebkitBackgroundClip:'text',
color:'transparent'
}}>
 Projects
</span>

</h2>

</div>


<p style={{
color:'#777',
marginBottom:'50px'
}}>
Creative projects & real world applications 🚀
</p>




<div
style={{
display:'grid',
gap:'35px'
}}
>


{
projects.map((p,i)=>(


<div
key={p.title}

style={{

position:'relative',

background:
'rgba(255,255,255,0.03)',

borderRadius:'28px',

padding:'30px',

border:
`1px solid ${p.color}40`,

backdropFilter:'blur(10px)',


opacity:visible?1:0,

transform:
visible?'scale(1)':'scale(.9)',

transition:
`all .6s ease ${i*.2}s`,

overflow:'hidden'

}}



onMouseMove={(e)=>{

const card=e.currentTarget

const x =
(e.clientX-card.offsetLeft)/
card.offsetWidth-0.5

const y =
(e.clientY-card.offsetTop)/
card.offsetHeight-0.5


card.style.transform=
`
perspective(900px)
rotateX(${y*-8}deg)
rotateY(${x*8}deg)
scale(1.02)
`

}}


onMouseLeave={(e)=>{

e.currentTarget.style.transform=
'scale(1)'

}}

>



{/* project number */}

<div
style={{
position:'absolute',
right:'20px',
top:'15px',
fontSize:'4rem',
fontWeight:900,
color:p.color+'20'
}}
>
0{i+1}
</div>




<div
style={{
display:'flex',
gap:'25px',
alignItems:'center'
}}
>


<div
style={{

fontSize:'4rem',

width:'90px',
height:'90px',

display:'flex',
alignItems:'center',
justifyContent:'center',

borderRadius:'25px',

background:p.color+'20',

boxShadow:
`0 0 40px ${p.color}50`,

animation:'float 3s infinite'

}}
>
{p.emoji}

</div>




<div>

<h3 style={{
color:'#fff',
fontSize:'1.6rem',
marginBottom:'5px'
}}>
{p.title}
</h3>


<p style={{
color:p.color,
fontWeight:700
}}>
{p.subtitle}
</p>


</div>


</div>





<p style={{
color:'#aaa',
lineHeight:1.8,
margin:'25px 0'
}}>
{p.desc}
</p>





<div
style={{
display:'flex',
flexWrap:'wrap',
gap:'10px'
}}
>


{
p.tags.map(tag=>(

<span
key={tag}

style={{

padding:'6px 14px',

borderRadius:'20px',

color:p.color,

border:
`1px solid ${p.color}50`,

background:p.color+'15',

fontSize:'0.75rem',

transition:'.3s'

}}

onMouseEnter={
e=>{
e.currentTarget.style.transform=
'scale(1.1)'
}
}

>

{tag}

</span>

))
}

</div>




<div
style={{
marginTop:'30px',
display:'flex',
gap:'15px'
}}
>


<a
href={p.demo}
target="_blank"
rel="noreferrer"

style={{
textDecoration:'none',
color:'#fff',
background:
`linear-gradient(90deg,${p.color},#ec4899)`,
padding:'12px 25px',
borderRadius:'30px',
fontWeight:700
}}
>

🚀 Live

</a>



<a
href={p.code}
target="_blank"
rel="noreferrer"

style={{
textDecoration:'none',
color:p.color,
border:
`1px solid ${p.color}`,
padding:'12px 25px',
borderRadius:'30px'
}}
>

💻 Code

</a>



</div>


</div>


))
}


</div>


</div>



<style>

{`

@keyframes float{

0%{
transform:translateY(0px)
}

50%{
transform:translateY(-15px)
}

100%{
transform:translateY(0px)
}

}

`}

</style>


</section>

)

}