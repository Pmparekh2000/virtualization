import React, { useState } from 'react'

const VirtualizedList = ({dataList=[], height, width, itemHeight}) => {
    // state values maintaining starting and ending indices of items to be shown in list.
    const [indices, setIndices] = useState([0, Math.floor(height/itemHeight)]);
    const visibleList = dataList.slice(indices[0], indices[1]);

    const handleItemWrapperScroll = (e) => {
        const {scrollTop} = e.target;
        const newStartIndex = Math.floor(scrollTop / itemHeight);
        const newEndIndex = newStartIndex + Math.floor(height / itemHeight);
        setIndices([newStartIndex, newEndIndex]);
    }

    if (dataList === null || dataList === undefined) {
        return <p>List is null</p>
    }
    return (
        dataList.length > 0 ? (<div onScroll={(e) => handleItemWrapperScroll(e)} className="virtualizedlist-container" style={{height, width}}>
            <div style={{height: dataList?.length*itemHeight, position: 'relative'}}>
                {visibleList?.map((item, index) => {
                    return (
                        <div key={index} className='item' style={{
                            height: itemHeight,
                            margin: 5,
                            border: '1px solid black',
                            borderRadius: 5,
                            cursor: 'pointer',
                            position: 'absolute',
                            top: (indices[0] + index) * itemHeight,
                            width: "100%",
                            textAlign: 'center'
                        }}>{"Item " + item}</div>
                    )
                })}
            </div>
        </div>) : (
            <div>List is empty</div>
        )
    )
}

// Instead of using "absolute" positioning, one can even make use of "translateY" with similar logic for more optimization.
export default VirtualizedList