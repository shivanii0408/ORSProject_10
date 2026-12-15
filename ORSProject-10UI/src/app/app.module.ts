
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Form Components
import { CollegeComponent } from './college/college.component';
import { StudentComponent } from './student/student.component';
import { FacultyComponent } from './faculty/faculty.component';
import { CourseComponent } from './course/course.component';
import { RoleComponent } from './role/role.component';
import { MarksheetComponent } from './marksheet/marksheet.component';
import { SubjectComponent } from './subject/subject.component';
import { TimetableComponent } from './timetable/timetable.component';
import { UserComponent } from './user/user.component';

// List Components
import { UserListComponent } from './user/user-list.component';
import { RolelistComponent } from './role/role-list.component';
import { CollegelistComponent } from './college/college-list.component';
import { CourselistComponent } from './course/course-list.component';
import { FacultylistComponent } from './faculty/faculty-list.component';
import { MarksheetlistComponent } from './marksheet/marksheet-list.component';
import { StudentlistComponent } from './student/student-list.component';
import { SubjectlistComponent } from './subject/subject-list.component';
import { TimetablelistComponent } from './timetable/timetable-list.component';

// Navbar and Footer
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';

@NgModule({
  declarations: [

    AppComponent,

    // Form Components
    CollegeComponent,
    StudentComponent,
    FacultyComponent,
    CourseComponent,
    RoleComponent,
    MarksheetComponent,
    SubjectComponent,
    TimetableComponent,
    UserComponent,

    // List Components
    UserListComponent,
    RolelistComponent,
    CollegelistComponent,
    CourselistComponent,
    FacultylistComponent,
    MarksheetlistComponent,
    StudentlistComponent,
    SubjectlistComponent,
    TimetablelistComponent,

    // Navbar and Footer
    NavbarComponent,
    FooterComponent,
    DashboardComponent,
    LoginComponent,
    SignupComponent

  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],

  providers: [],

  bootstrap: [AppComponent]

})
export class AppModule { }
