import { useState } from 'react';
import { skillList } from './data';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import "./App.css";

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const hasNext = index < skillList.length - 1;

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handleBackClick() {
    if (index === 0) {
      setIndex(skillList.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  let skill = skillList[index];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <Card variant="outlined" sx={{ maxWidth: 600, width: '100%', minHeight: 400, padding: '10px' }}>
        <CardHeader
          title="10 Things that Require Zero Talent"
          subheader="by Aian Jae Garcia"
          titleTypographyProps={{ variant: 'h5' }}
        />

        <CardMedia
          component="img"
          height="300"
          sx={{ objectFit: "contain" }}
          image={skill.url}
          alt={skill.alt}
        />

        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: '500', mb: 1 }}>
            {skill.thing}
          </Typography>
          

          <Typography variant="body1" color="text.secondary" sx={{ minHeight: '80px', mb: 2 }}>
            {skill.detail}
          </Typography>

          <CardActions disableSpacing sx={{ px: 0 }}>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" onClick={handleBackClick} sx={{ textTransform: 'uppercase' }}>
                Back
              </Button>
              <Button variant="contained" onClick={handleNextClick} sx={{ textTransform: 'uppercase' }}>
                Next
              </Button>
            </Stack>
          </CardActions>
        </CardContent>
      </Card>
    </div>
  );
}