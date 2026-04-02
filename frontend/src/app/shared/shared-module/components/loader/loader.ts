import { Component } from '@angular/core';
import { LoaderService } from '../../../service/loading-service/loader.service';

@Component({
  selector: 'app-loader',
  standalone: false,
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader {
  constructor(public loaderService:LoaderService) {}
}
