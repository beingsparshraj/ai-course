import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, CircularProgress } from '@mui/material';

export default function AlertDialog({ loading }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (loading) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [loading]);

  return (
    <Dialog
      open={open}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">
        Generating Your Course...
      </DialogTitle>
      <DialogContent className="flex items-center gap-3">
        <CircularProgress size={24} />
        <DialogContentText id="alert-dialog-description">
          Please wait, we are generating your course.
        </DialogContentText>
      </DialogContent>
    </Dialog>
  );
}
