import '../src/paly.css';
import './index.css';

import {
  useRef,
  useState,
} from 'react';

import Audio1 from './Audio1.mp3';
import Audio3 from './Audio3.mp3';
import image from './image.jpg';
import image2 from './image2.jpg';

const MusicPalyer = () => {
    let [isplay, setPlay] = useState(false)
    let [currentTime, setCurrentTime] = useState(0)

    let audioRef = useRef(null)
    let songs = [
        {

            title: "Aagar Tum Sath Ho",
            image: image,
            src: Audio1
        },
        {

            title: "Nange Alava",
            image: image2,
            src: Audio3
        }
    ]
  

    let [currentSongIndex, setCurrentSongIndex] = useState(0)
    let currentSong = songs[currentSongIndex]
    let [isLooping, setIsLooping] = useState(false)

    // !play or pause function

    let playorPauseHandler = () => {
        if (isplay) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }
        setPlay(!isplay)
    }
    // ! timeHandler function

    let timeHandlerFunction = (e) => {
        setCurrentTime(e.target.currentTime)
    }
  