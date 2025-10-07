import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

// Firebase Modules
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { environment } from 'src/environments/environment.prod';

// Components
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotComponent } from './pagenot/pagenot.component';
import { BannerComponent } from './banner/banner.component';
import { OfferingComponent } from './offering/offering.component';
import { IndustryComponent } from './industry/industry.component';
import { TechstartComponent } from './techstart/techstart.component';
import { TechoutfitComponent } from './techoutfit/techoutfit.component';
import { TraineeComponent } from './trainee/trainee.component';
import { ScrollbarComponent } from './scrollbar/scrollbar.component';
import { ActivitiesComponent } from './navbarcomponent/activitiespage/activities/activities.component';
import { CoursesComponent } from './navbarcomponent/coursespage/courses/courses.component';
import { CertificationComponent } from './navbarcomponent/certificationpage/certification/certification.component';
import { PlacementsComponent } from './navbarcomponent/placementspage/placements/placements.component';
import { TeamsComponent } from './navbarcomponent/teampage/teams/teams.component';
import { RegistrationComponent } from './navbarcomponent/registration/registration.component';
import { HeroComponent } from './navbarcomponent/teampage/hero/hero.component';
import { TeamComponent } from './navbarcomponent/teampage/team/team.component';
import { ContactComponent } from './navbarcomponent/teampage/contact/contact.component';
import { HeroselectionComponent } from './navbarcomponent/certificationpage/heroselection/heroselection.component';
import { PreloadingComponent } from './preloading/preloading.component';
import { CertificateComponent } from './navbarcomponent/certificationpage/certificate/certificate.component';
import { Heroselection1Component } from './navbarcomponent/placementspage/heroselection1/heroselection1.component';
import { PlacedComponent } from './navbarcomponent/placementspage/placed/placed.component';
import { TotalplacedComponent } from './navbarcomponent/placementspage/totalplaced/totalplaced.component';
import { CourselComponent } from './navbarcomponent/activitiespage/coursel/coursel.component';
import { Intro1Component } from './navbarcomponent/activitiespage/intro1/intro1.component';
import { Intro2Component } from './navbarcomponent/activitiespage/intro2/intro2.component';
import { Intro3Component } from './navbarcomponent/activitiespage/intro3/intro3.component';
import { Intro4Component } from './navbarcomponent/activitiespage/intro4/intro4.component';
import { Heroselection4Component } from './navbarcomponent/activitiespage/heroselection4/heroselection4.component';
import { IndustrybannerComponent } from './navbarcomponent/coursespage/industrybanner/industrybanner.component';
import { ComboComponent } from './navbarcomponent/coursespage/combo/combo.component';
import { CertificateverifyComponent } from './navbarcomponent/certificateverify/certificateverify.component';
import { CertiverifyComponent } from './navbarcomponent/certificateverify/certiverify/certiverify.component';
import { AwsandgenaiComponent } from './navbarcomponent/coursespage/combo/awsandgenai/awsandgenai.component';
import { MadanduiuxComponent } from './navbarcomponent/coursespage/combo/madanduiux/madanduiux.component';
import { AwsredhatComponent } from './navbarcomponent/coursespage/combo/awsredhat/awsredhat.component';
import { JfsuiuxComponent } from './navbarcomponent/coursespage/combo/jfsuiux/jfsuiux.component';
import { AwsdevComponent } from './navbarcomponent/coursespage/combo/awsdev/awsdev.component';
import { AwsjavaComponent } from './navbarcomponent/coursespage/combo/awsjava/awsjava.component';
import { AwsccnaComponent } from './navbarcomponent/coursespage/combo/awsccna/awsccna.component';
import { AwsgenaiComponent } from './navigratecomponent/awsgenai/awsgenai.component';
import { CirruclumComponent } from './navigratecomponent/awsgenai/cirruclum/cirruclum.component';
import { Awsredhat1Component } from './navigratecomponent/awsredhat1/awsredhat1.component';
import { Cirruclum1Component } from './navigratecomponent/awsredhat1/cirruclum1/cirruclum1.component';
import { Maduiux1Component } from './navigratecomponent/maduiux1/maduiux1.component';
import { Jfsuiux1Component } from './navigratecomponent/jfsuiux1/jfsuiux1.component';
import { Awsdev1Component } from './navigratecomponent/awsdev1/awsdev1.component';
import { Awsjava1Component } from './navigratecomponent/awsjava1/awsjava1.component';
import { Awsccna1Component } from './navigratecomponent/awsccna1/awsccna1.component';
import { Cirruclum2Component } from './navigratecomponent/awsjava1/cirruclum2/cirruclum2.component';
import { Cirruclum3Component } from './navigratecomponent/jfsuiux1/cirruclum3/cirruclum3.component';
import { Cirruclum4Component } from './navigratecomponent/maduiux1/cirruclum4/cirruclum4.component';
import { Cirruclum5Component } from './navigratecomponent/awsdev1/cirruclum5/cirruclum5.component';
import { Cirruclum6Component } from './navigratecomponent/awsccna1/cirruclum6/cirruclum6.component';
import { TermsComponent } from './terms/terms.component';
import { CertiComponent } from './certi/certi.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    WelcomeComponent,
    PagenotComponent,
    BannerComponent,
    OfferingComponent,
    IndustryComponent,
    TechstartComponent,
    TechoutfitComponent,
    TraineeComponent,
    ScrollbarComponent,
    ActivitiesComponent,
    CoursesComponent,
    CertificationComponent,
    PlacementsComponent,
    TeamsComponent,
    RegistrationComponent,
    HeroComponent,
    TeamComponent,
    ContactComponent,
    HeroselectionComponent,
    PreloadingComponent,
    CertificateComponent,
    Heroselection1Component,
    PlacedComponent,
    TotalplacedComponent,
    CourselComponent,
    Intro1Component,
    Intro2Component,
    Intro3Component,
    Intro4Component,
    Heroselection4Component,
    IndustrybannerComponent,
    ComboComponent,
    CertificateverifyComponent,
    CertiverifyComponent,
    AwsandgenaiComponent,
    MadanduiuxComponent,
    AwsredhatComponent,
    JfsuiuxComponent,
    AwsdevComponent,
    AwsjavaComponent,
    AwsccnaComponent,
    AwsgenaiComponent,
    CirruclumComponent,
    Awsredhat1Component,
    Cirruclum1Component,
    Maduiux1Component,
    Jfsuiux1Component,
    Awsdev1Component,
    Awsjava1Component,
    Awsccna1Component,
    Cirruclum2Component,
    Cirruclum3Component,
    Cirruclum4Component,
    Cirruclum5Component,
    Cirruclum6Component,
    TermsComponent,
    CertiComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFirestoreModule,
    AngularFireAuthModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
