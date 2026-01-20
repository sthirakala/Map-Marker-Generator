/// <reference types="@types/google.maps" />
import {User} from './User';
import {Company} from './Company';
import { faker } from "@faker-js/faker";

interface MapMarker{
    location:{
        lat: number;
        lng: number;
    };
    markerContent(): string;
}

export class CustomMap{
    private googleMap: google.maps.Map;
    constructor(divId: string){
        this.googleMap = new google.maps.Map(document.getElementById('map') as HTMLElement, {
            zoom: 1,
            center: {
            lat: 0,
            lng: 0
        }
    });
    } 
    addMarker(mapMarker: MapMarker): void{
        const marker = new google.maps.Marker({
            map: this.googleMap,
            position:{
                lat:mapMarker.location.lat,
                lng: mapMarker.location.lng
            }
        });
        marker.addListener('click', () =>{
            const infoWindow = new google.maps.InfoWindow({
                content: mapMarker.markerContent()
            });
            infoWindow.open(this.googleMap, marker); 
        }); 
    }
}
