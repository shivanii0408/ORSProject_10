
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpserviceService {

  constructor(private httpClient: HttpClient) { }

  post(endpoint: any, formData: any, callBack: any) {

    this.httpClient.post(endpoint, formData).subscribe(
      (response: any) => {
        callBack(response);
      },
      (error) => {
        console.error('POST API Error:', error);
        console.error('Status:', error.status);
        console.error('URL:', endpoint);

        callBack({
          success: false,
          result: {
            message: error.error?.message || error.statusText || 'API request failed'
          }
        });
      }
    );
  }

  get(endpoint: any, callBack: any) {

    this.httpClient.get(endpoint).subscribe(
      (response: any) => {
        callBack(response);
      },
      (error) => {
        console.error('GET API Error:', error);
        console.error('Status:', error.status);
        console.error('URL:', endpoint);

        callBack({
          success: false,
          result: {
            message: error.error?.message || error.statusText || 'API request failed'
          }
        });
      }
    );
  }
}
