import { Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { getISTDatetime } from '../../utilities/DatetimeUtils';

const UTCDateTime = () => {
  const [istDateTime, setIstDateTime] = useState(getISTDatetime());

  useEffect(() => {
    const timer = setInterval(() => {
      setIstDateTime(getISTDatetime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Typography
      variant="h3"
      component="h3"
      sx={{
        fontWeight: '400',
        fontSize: { xs: '10px', sm: '12px' },
        color: 'rgba(255, 255, 255, .7)',
        lineHeight: 1,
        paddingRight: '2px',
        fontFamily: 'Poppins',
      }}
    >
      {istDateTime} IST
    </Typography>
  );
};

export default UTCDateTime;
