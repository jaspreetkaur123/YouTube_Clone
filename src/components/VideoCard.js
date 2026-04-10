import React from 'react'

const VideoCard = ({info}) => {
console.log(info);

const {snippet, statistics} = info;
const {channelTitle, title, thumbnails}= snippet;
return (
<div className=' md:max-lg:flex p-5 m-2 w-50 shadow-lg'>
  <img className="w-16 md:w-32 lg:w-48 rounded-lg" alt="thumbnail" src={thumbnails.medium.url} />
  <ul>
    {/* <li className='font-thin justify-normal'>{title}</li> */}
    {/* <li className='font-bold py-2'>{channelTitle}</li> */}
    <li>{statistics.viewCount}views</li>
  </ul>

</div>
)
};

export default VideoCard;