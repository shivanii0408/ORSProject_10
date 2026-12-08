
import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-college',
  templateUrl: './college.component.html',
  styleUrls: ['./college.component.css']
})
export class CollegeComponent {

  form: any = {
    data: {},
    Message: ''
  };

  constructor(private httpService: HttpserviceService) {
  }

  save() {

    console.log(this.form.data);

    this.httpService.post(
      'http://localhost:8080/College/save',
      this.form.data,
      (res: any) => {

        console.log(res);

        if (res.success == true) {
          this.form.Message = "College added successfully..!!";
          this.form.data = {};
        } else {
          this.form.Message = "College not added";
        }

      }
    );
  }
}
