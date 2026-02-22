/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import type { FormEvent } from "react";
import { useActivities } from "../../../lib/hooks/useActivities";

export default function ActivityForm() {
    const { updateActivity, createActivity } = useActivities();
    const activity = {} as Activity;
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data: any = {};

        formData.forEach((value, key) => {
            data[key] = value;
        });

        if (activity) {
            data.id = activity.id;
            try {
                await updateActivity.mutateAsync(data)
            } catch (error) {
                console.error('Update failed:', error)
            }
        }
        
    };


  return (
<Paper sx={{borderRadius:3,padding:3}}>
    <Typography variant="h5" gutterBottom color="primary">
        Create activity
    </Typography>
    <Box component='form' onSubmit={handleSubmit} display='flex' flexDirection='column' gap={3}>
<TextField name='title' label='Title' defaultValue={activity?.title}/>
<TextField name='Description' label='Description' defaultValue={activity?.description} multiline rows={3}/>
<TextField name='Category' label='Category' defaultValue={activity?.category}/>
<TextField name='Date' label='Date' type="date" defaultValue={activity?.date}/>
<TextField name='City' label='City' defaultValue={activity?.city}/>
<TextField name='Venue' label='Venue' defaultValue={activity?.venue}/>
<Box display='flex'justifyContent='end' gap={3}>
<Button color='inherit' >Cancel</Button>
                  <Button type="submit" color='success' variant="contained"
                      disabled={updateActivity.isPending || createActivity.isPending}
                  >Submit</Button>


    </Box>

    </Box>
</Paper>
  )
}
