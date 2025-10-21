const express = require('express');
const router = express.Router();
const squadData = [
    { name: 'Rohit Paudel', role: 'Batsman (Captain)', notes: 'Captain, Right-handed, Off-break', link: 'http://localhost:8001/cricket/rohitPoudel' },
    { name: 'Dipendra Singh Airee', role: 'All-rounder (Vice-Captain)', notes: 'Vice-Captain, Right-handed, Off-break', link: '' },
    { name: 'Sandeep Lamichhane', role: 'Bowler', notes: 'Leg-spin, Right-handed bat', link: 'http://localhost:8001/cricket/sandeepLamichhane' },
    { name: 'Aasif Sheikh', role: 'Wicketkeeper-Batsman', notes: 'Opening batsman, Right-handed', link: '' },
    { name: 'Kushal Bhurtel', role: 'Batsman', notes: 'Right-handed, Leg-break', link: '' },
    { name: 'Sompal Kami', role: 'Bowler', notes: 'Fast-medium, Right-handed', link: '' },
    { name: 'Karan KC', role: 'Bowler', notes: 'Fast-medium, Right-handed', link: '' },
    { name: 'Kushal Malla', role: 'All-rounder', notes: 'Left-handed, Slow left-arm orthodox', link: '' },
    { name: 'Nandan Yadav', role: 'Bowler', notes: 'Right-arm medium, Returning from injury', link: '' },
    { name: 'Mohammad Aadil Alam', role: 'All-rounder', notes: 'Right-handed, Right-arm medium', link: '' },
    { name: 'Sundeep Jora', role: 'Batsman', notes: 'Right-handed', link: '' },
    { name: 'Aarif Sheikh', role: 'All-rounder', notes: 'Right-handed, Right-arm medium', link: '' },
    { name: 'Lalit Rajbanshi', role: 'Bowler', notes: 'Slow left-arm orthodox', link: '' },
    { name: 'Gulsan Jha', role: 'All-rounder', notes: 'Left-handed, Right-arm medium', link: '' },
    { name: 'Lokesh Bam', role: 'Wicketkeeper-Batsman', notes: 'Right-handed, Called up for domestic form', link: '' }
];
router.get(['/cricketNepal','/'],(req,res)=>{
    res.render('view',{
        title : 'Nepal Cricket team',
        squad :squadData
    });
});



router.get('/:player',(req,res)=>{
    const player = req.params.player;
    res.render(player);
})
module.exports = router;

