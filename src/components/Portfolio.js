import '../stylesheets/Portfolio.css'
import Header from './Header';
import { useEffect, useContext } from 'react'
import DataContext from '../context/Datacontext'
import defaultImage from '../Assets/Images/image.png'
import githubImage from '../Assets/Images/GitHub-Logo.png'
import opalconImage from '../Assets/Images/opalconSiteImage.png'
import afriPulseImage from '../Assets/Images/AfriPulseHomePage.png'
// import whoosh1 from '../Assets/Audio/hidden-blade-draw.mp3'
// import whoosh2 from '../Assets/Audio/hidden-blade-retract.mp3'


//to play sound on entering portfolio item, uncomment lines 7-8 (import of sounds), 18-21 (defining sound playing function) and 46 (calling functions on entering item)


const Portfolio = () => {

  const { dark } = useContext(DataContext)

  // const playSound = (sound)=>{
  //   var audio = new Audio(sound)
  //   audio.play()
  // }

  let projectList = [
    {key:'0', projectImg: githubImage, projectName:"Explore My GitHub Profile", projectLink:"https://github.com/JM-TheLoner", projectDescription:"Browse my repositories, code, and experiments."},
    {key:'1', projectImg: opalconImage, projectName:"Opalcon Branding", projectLink:"https://opalcon-branding.onrender.com/", projectDescription:"A responsive branding website concept featuring an interactive and dynamic user interface."},
    {key:'2', projectImg:afriPulseImage, projectName:"Afri-Pulse", projectLink:"https://afri-pulse.onrender.com/", projectDescription:"A blood donation and request platform connecting donors and people in need with facilities"},
    ]

  useEffect(()=>{
    window.scrollTo(0,0)
 }, [])

  return (
    <div className={!dark ? 'Portfolio' : 'dPortfolio'}>
      <Header/> 
      
      <div className='portfolioContent'>
        <div className={!dark ? 'projTitle lightWrap' : 'projTitle darkWrap'}>
          <h1 className={!dark ? 'featured lightFeat' : 'featured darkFeat'}>Featured Projects</h1>  
          <h1 className={!dark ? 'recent lightWords' : 'recent darkWords'}>Some Of My Recent Work</h1>  
        </div>
        <div className='projectlister'
        >  
          {projectList.map((project)=>(
            <a href={project.projectLink}
            // onMouseEnter={()=>{playSound(whoosh1)}} onMouseLeave={()=>{playSound(whoosh2)}}
            key={project.key}
            >
              <div className={!dark ? 'project' : 'dproject'}> 
                <div className={project===projectList[0] ? 'gitImageContainer' : 'imageContainer'}>
                  <img className='image' src={project.projectImg || defaultImage} alt=''/>
                </div>
                <div className='projectWords'>
                  <p className={!dark ? 'projectname lightWords' : 'projectname darkWords'}>{project.projectName}</p>
                  <p className={!dark ? 'projectdesc lightWords' : 'projectdesc darkWords'}>{project.projectDescription}</p>
                </div>
              </div>
            </a>
          ))}
        </div>        
      </div>

    </div>
  )
}

export default Portfolio
