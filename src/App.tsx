import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./slice";
import { Button, Container, Stack, Typography } from "@mui/material";
import type { RootState } from "./store";
import type { AppDispatch } from "./store";

function App() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <Container sx={{ textAlign: "center", marginTop: 5 }}>
      <Typography variant="h4" gutterBottom>
        Counter: {count}
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="center">
        <Button
          variant="contained"
          color="primary"
          onClick={() => dispatch(increment())}
        >
          +
        </Button>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => dispatch(decrement())}
        >
          -
        </Button>
      </Stack>
    </Container>
  );
}

export default App;
