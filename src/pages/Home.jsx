import Community from '../components/sections/Community';
import SliderSection from '../components/sections/SliderSection';
import HeroSection from '../components/sections/HeroSection';
import LiveDataSection from '../components/sections/LiveDataSection';
import CaseStudySection from '../components/sections/CaseStudySection';
import GrowthSection from '../components/sections/GrowthSection';
import BlurredBox from '../components/ui/BlurredBox';
import GallerySlider from '../components/sections/GallerySlider';

const Home = () => {
    return (
        <>
            <section className='w-full py-5 bg-[rgb(18,18,18)] text-white diatype overflow-hidden relative text-center'>

                {/* top background images(circle) */}
                <img src="images/bg-circle.png" alt="" className='z-10 absolute -left-[46%] -top-[3%] w-[80%]' />
                <img src="images/bg-circle.png" alt="" className='z-10 absolute -right-[62%] -top-[0%]' />

                {/* Hero Section */}
                <HeroSection/>

                {/* Slider */}
                <SliderSection/>                

                {/* Join Community */}
                <Community />

                {/* Live Data */}
            <img src="images/bg-3.png" alt="" className='absolute md:hidden block left-0 w-full z-0' />

                <LiveDataSection />

                {/* Designed for real world use. */}
                <CaseStudySection />

                {/* Build for growth. */}
                <GrowthSection />

                {/* Gallery Slider */}
                <GallerySlider />

                {/* Blurred box bg Image */}
                <img src="images/bg-2.png" alt="" className='absolute left-0 -bottom-[10%] w-full z-10' />

                {/* Blurred Content Box */}
                <BlurredBox />

            </section>
        </>
    )
}

export default Home
