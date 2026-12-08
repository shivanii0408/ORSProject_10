import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.css']
})
export class RoleComponent {

  form: any = {
    data: {},
    Message: ''
  };

  constructor(private httpService: HttpserviceService) {
  }

  save() {

    console.log(this.form.data);

    this.httpService.post(
      'http://localhost:8080/Role/save',
      this.form.data,
      (res: any) => {

        console.log(res);

        if (res.success == true) {
          this.form.Message = res.result.message;
          this.form.data = {};
        } else {
          this.form.Message = res.result.message;
        }

      }
    );
  }
}