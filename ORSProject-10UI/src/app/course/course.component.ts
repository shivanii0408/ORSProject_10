
import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent {

  form: any = {
    data: {},
    Message: ''
  };

  constructor(private httpService: HttpserviceService) {
  }

  save() {

    console.log(this.form.data);

    this.httpService.post(
      'http://localhost:8080/Course/save',
      this.form.data,
      (res: any) => {

        console.log(res);

        if (res.success == true) {
          this.form.Message = "Course added successfully..!!";
          this.form.data = {};
        } else {
          this.form.Message = "Course not added";
        }

      }
    );
  }
}
