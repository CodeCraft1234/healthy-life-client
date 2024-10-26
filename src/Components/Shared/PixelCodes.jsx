'use client';
import Swal from 'sweetalert2';
import { useState, useEffect, useCallback } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography } from '@mui/material';
import useAxiosPublic from '../Hook/useAxiosPublic';

const PixelCodes = () => {
  const [pixelData, setPixelData] = useState([]);
  const AxiosPublic = useAxiosPublic();

  // Memoizing the fetch function with useCallback
  const fetchPixelData = useCallback(async () => {
    try {
      const res = await AxiosPublic.get('/pixel');
      setPixelData(res.data); // Assuming response contains the pixel data array
    } catch (error) {
      console.error('Error fetching pixel data:', error);
    }
  }, [AxiosPublic]); // Only recreates the function when AxiosPublic changes

  useEffect(() => {
    fetchPixelData(); // Fetch data on component mount
    const interval = setInterval(() => {
      fetchPixelData();
    }, 10000); // Fetch every 10 seconds

    return () => clearInterval(interval); // Clean up interval on component unmount
  }, [fetchPixelData]); // Add fetchPixelData as a dependency

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this pixel code!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    }).then((result) => {
      if (result.isConfirmed) {
        AxiosPublic.delete(`/pixel/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "The pixel code has been deleted.",
                icon: "success",
              });
              fetchPixelData(); // Optionally refetch immediately after deletion
            } else {
              Swal.fire({
                title: "Error!",
                text: "Failed to delete the pixel code.",
                icon: "error",
              });
            }
          })
          .catch((error) => {
            console.error('Error deleting pixel code:', error);
            Swal.fire({
              title: "Error!",
              text: "An error occurred while deleting the pixel code.",
              icon: "error",
            });
          });
      }
    });
  };

  const handlePixelSubmit = (e) => {
    e.preventDefault();
    const data = e.target.pixelCode.value;
    const newPixel = {
      pixelId: data,
      date: new Date(),
    };

    AxiosPublic.post('/pixel', newPixel)
      .then((res) => {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Pixel Code has been saved',
          showConfirmButton: false,
          timer: 1500,
        });
        fetchPixelData(); 
      })
      .catch((error) => {
        console.error('Error creating pixel code:', error);
      });
  };

  const handleEdit = (id, newPixelId) => {
    const updatedPixel = { pixelId: newPixelId };

    AxiosPublic.put(`/pixel/${id}`, updatedPixel)
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          Swal.fire({
            title: 'Updated!',
            text: 'The pixel code has been updated.',
            icon: 'success',
          });
          fetchPixelData(); // Optionally refetch immediately after update
        } else {
          Swal.fire({
            title: 'Error!',
            text: 'Failed to update the pixel code.',
            icon: 'error',
          });
        }
      })
      .catch((error) => {
        console.error('Error updating pixel code:', error);
        Swal.fire({
          title: 'Error!',
          text: 'An error occurred while updating the pixel code.',
          icon: 'error',
        });
      });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <div className="my-5 bg-white py-5 px-5 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Add Meta Pixel Code</h2>
        <form onSubmit={handlePixelSubmit}>
          <div className="mb-4">
            <label htmlFor="pixelCode" className="block text-sm font-medium text-gray-700">
              Meta Pixel Code
            </label>
            <input
              type="text"
              id="pixelCode"
              name="pixelCode"
              placeholder="Enter your Meta Pixel Code"
              className="mt-1 block text-black bg-white w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              required
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Submit Pixel Code
          </button>
        </form>
      </div>

      <Typography variant="h4" gutterBottom align="center">Pixel Codes</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Pixel ID</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pixelData.map((pixel) => (
              <TableRow key={pixel._id}>
                <TableCell>{pixel.pixelId}</TableCell>
                <TableCell align="right">
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(pixel._id)}
                    style={{ marginLeft: '10px' }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default PixelCodes;
