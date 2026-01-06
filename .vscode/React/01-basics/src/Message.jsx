import React from 'react';

const Message = ({count}) => {
  //console.log(prop);
  return (
  <p>
    You have read <strong>{count}</strong> pieces of advices.
    </p>
  );
};

export default Message;
