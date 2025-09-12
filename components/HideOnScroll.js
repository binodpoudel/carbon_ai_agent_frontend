import { useScrollTrigger, Slide } from '@mui/material';

export default function HideOnScroll(props) {
  const trigger = useScrollTrigger({ target: typeof window !== 'undefined' ? window : undefined });
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {props.children}
    </Slide>
  );
}