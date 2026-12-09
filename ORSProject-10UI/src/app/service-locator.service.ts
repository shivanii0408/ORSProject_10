import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpserviceService } from './httpservice.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceLocatorService {

  endpoints: any = {
    USER: 'http://localhost:8080/User'
  };

  constructor(
    public httpservice: HttpserviceService,
    public router: Router
  ) { }

  forward(page: any) {
    this.router.navigate([page]);
  }
}