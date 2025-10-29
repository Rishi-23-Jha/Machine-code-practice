
const ProgressBar = ({progress}) => {

    return (
         <div className="outer">
             <div className="inner" style={{width : `${progress}%`, transform: `translateX(${"100-progress"})`
         }}>
                    {progress}%
              </div>
       </div>
    )
}

export default ProgressBar