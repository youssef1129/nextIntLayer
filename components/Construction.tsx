import { useIntlayer } from 'next-intlayer/server';
import Image from 'next/image'
const Construction = () => {
    const content = useIntlayer("construction");
    return (
        <div className='flex flex-col lg:flex-row items-center justify-center min-h-screen p-6 lg:p-24 gap-12 bg-[#272149]'>
            <section className='flex flex-col gap-8 items-start max-w-2xl'>
                <div className='bg-[#363058] text-[#a199d2] px-4 py-1.5 rounded-full text-sm font-medium'>
                    {content.title}
                </div>
                <h1 className='text-4xl lg:text-6xl font-bold text-white leading-tight'>
                    {content.description}
                </h1>
                <p className='text-lg lg:text-xl text-[#a199d2] leading-relaxed flex flex-wrap items-center gap-x-2'>
                    {content.description2.before}
                    <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                        <Image src="/assets/brand.png" alt="Stolos Logo" width={24} height={24} className="inline-block" />
                        {content.description2.brand}
                    </span>
                    {content.description2.after}
                </p>
                <div className='flex items-center gap-4 cursor-pointer'>
                    <Image src="/assets/rightArrow.png" alt="Arrow" width={16} height={16} />
                    <span className='text-[#E1C3FF] font-semibold uppercase tracking-wider text-sm'>
                        {content.news}
                    </span>
                </div>
            </section>
            <div className='relative w-full max-w-[400px] aspect-[4/7] lg:w-[400px]'>
                <Image 
                    src={content.mascot} 
                    alt="construction mascot" 
                    fill
                    className="object-contain"
                    priority
                />
            </div>
        </div>
    )
}

export default Construction