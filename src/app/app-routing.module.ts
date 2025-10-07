import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotComponent } from './pagenot/pagenot.component';
import { ActivitiesComponent } from './navbarcomponent/activitiespage/activities/activities.component';
import { CoursesComponent } from './navbarcomponent/coursespage/courses/courses.component';
import { CertificationComponent } from './navbarcomponent/certificationpage/certification/certification.component';
import { PlacementsComponent } from './navbarcomponent/placementspage/placements/placements.component';
import { TeamsComponent } from './navbarcomponent/teampage/teams/teams.component';
import { PreloadingComponent } from './preloading/preloading.component';
import { CertificateverifyComponent } from './navbarcomponent/certificateverify/certificateverify.component';
import { AwsgenaiComponent } from './navigratecomponent/awsgenai/awsgenai.component';
import { Awsredhat1Component } from './navigratecomponent/awsredhat1/awsredhat1.component';
import { Awsccna1Component } from './navigratecomponent/awsccna1/awsccna1.component';
import { Maduiux1Component } from './navigratecomponent/maduiux1/maduiux1.component';
import { Jfsuiux1Component } from './navigratecomponent/jfsuiux1/jfsuiux1.component';
import { Awsdev1Component } from './navigratecomponent/awsdev1/awsdev1.component';
import { Awsjava1Component } from './navigratecomponent/awsjava1/awsjava1.component';
import { TermsComponent } from './terms/terms.component';
import { CertificateComponent } from './certificate/certificate.component';
import { CertiComponent } from './certi/certi.component';




const routes: Routes = [

  {path:'',component:PreloadingComponent},
  {path:'welcome',component:WelcomeComponent},
  {path:'verification',component:CertificateverifyComponent},
  {path:'activities',component:ActivitiesComponent},
  {path:'courses',component:CoursesComponent},
  {path:'certificate',component:CertificateComponent},
  {path:'certification',component:CertificationComponent},
  {path:'certi',component:CertiComponent},
  {path:'placements',component:PlacementsComponent},
  {path:'teams',component:TeamsComponent},
  {path:'awsccna',component:Awsccna1Component},
  {path:'maduiux',component:Maduiux1Component},
  {path:'jfsuiux',component:Jfsuiux1Component},
  {path:'awsdev',component:Awsdev1Component},
  {path:'awsjava',component:Awsjava1Component},
  {path:'terms',component:TermsComponent},
  {path:'awsredhat',component:Awsredhat1Component},
  {path:'genai',component:AwsgenaiComponent},
  {path:'**',component:PagenotComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
