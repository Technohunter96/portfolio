'use client';

import { useEffect, useState } from 'react';
import { projects } from '@/data';
import { PinContainer } from './ui/Pin';
import { FaLocationArrow } from 'react-icons/fa';

type Status = { site: 'up' | 'waking' | 'down'; ci: 'passing' | 'failing' | 'unknown' };

// Green = everything fine, amber = waking up / unknown, red = site down or CI failing
function describe(status?: Status) {
  if (!status) return { color: 'bg-gray-400', text: 'Checking status…' };
  if (status.site === 'down') return { color: 'bg-red-500', text: 'Down' };
  if (status.ci === 'failing') return { color: 'bg-red-500', text: 'CI failing' };
  if (status.site === 'waking') return { color: 'bg-amber-400', text: 'Waking up' };
  if (status.ci === 'unknown') return { color: 'bg-amber-400', text: 'Live · CI unknown' };
  return { color: 'bg-green-400', text: 'Live · CI passing' };
}

const RecentProjects = () => {
  const [statuses, setStatuses] = useState<Record<number, Status> | null>(null);

  // Live site + CI status, one request for all cards (cached for 10 minutes on the server)
  useEffect(() => {
    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then(setStatuses)
      .catch(() => setStatuses(null));
  }, []);

  return (
    <div id='projects' className='py-20'>
      <h1 className='heading'>
        A small selection of
        <span className='text-purple'> recent projects</span>
      </h1>

      <div className='flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-10'>
        {projects.map(({ id, title, des, img, iconLists, link, url }) => (
          <div
            key={id}
            className='sm:h-[41rem] h-[32rem] lg:min-h-[32.5rem] flex items-center justify-center sm:w-[570px] w-[80vw]'
          >
            <PinContainer title={url} href={url}>
              <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className='relative flex items-center justify-center sm:w-[570px] w-[80vw] overflow-hidden sm:h-[40vh] h-[30vh] mb-10 no-underline cursor-pointer'
              >
                <div className='relative w-full h-full overflow-hidden lg:rounded-3xl bg-[#13162d]'>
                  <img src='/bg.png' alt='bg-img' />
                </div>
                <img src={img} alt={title} className='z-10 absolute bottom-0' />
              </a>

              <h1 className='font-bold lg:text-2xl md:text-xl text-base line-clamp-1'>{title}</h1>

              <p className='lg:text-xl lg:font-normal font-light text-sm line-clamp-2'>{des}</p>

              {/* Live status pill (same look as the DevStash badge in the hero) */}
              <a
                href={`${link}/actions`}
                target='_blank'
                rel='noopener noreferrer'
                title='Live status of the site and of the latest CI run (GitHub Actions)'
                className='mt-3 inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.05] px-3 py-1 text-xs hover:bg-white/[0.1] transition'
              >
                <span className='relative flex h-2 w-2'>
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${describe(statuses?.[id]).color}`} />
                </span>
                {describe(statuses?.[id]).text}
              </a>

              <div className='flex items-center justify-between mt-7 mb-3'>
                <div className='flex items-center'>
                  {iconLists.map((icon, idx) => (
                    <div
                      key={icon}
                      className='border border-white/[0.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center'
                      style={{
                        transform: `translateX(-${5 * idx + 2}px)`,
                      }}
                    >
                      <img src={icon} alt={icon} className='p-2' />
                    </div>
                  ))}
                </div>

                <a
                  href={link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex justify-center items-center cursor-pointer'
                >
                  <p className='flex lg:text-xl md:text-xs text-sm hover:underline'>
                    Check the repository
                  </p>
                  <FaLocationArrow className='ms-3' color='#CBACF9' />
                </a>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};
export default RecentProjects;
