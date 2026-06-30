<!doctype html>
<html>
<heading>
  <title>Cwis Robot</title>
  <link rel="stylesheet" href="./quiz.css">
  <script>
    function goBack() {
      window.location.href="../../homePageCy.html";
    }
  </script>
</heading>
<body>
  <div>
    <img class="aberLogo" src="../../../Images/AberLogo.png" width="35%">
  </div>
  <div class="lang">
  <p><a class="langTab" href="./quiz.php">English</a></p>
</div>
<div class="blurb">
  <h1>Cwis Gwybodaeth Gyffredinol: Robotiaid</h1>
  <p>Cafodd y cwis hwn ei ddefnyddio gyntaf fel ein 'cwis tafarn' ar-lein ar gyfer Wythnos Roboteg 2020. Mae'n cynnwys cwestiynau am robotiaid mewn llenyddiaeth, ffilm a realiti. Dyma weithgaredd grŵp hwyliog a heriol.</p>
</div>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">

<?php
//print_r($_POST);
//if(isset($_POST['submit']))
//{
	include 'score.php';
	if ($_SERVER["REQUEST_METHOD"] == "POST"){
		$submit = TRUE;
		echo "<p>Eich sgôr yw " . countCorrect() . " allan o " . count($answers) . "</p>";
		$tick = "&#10004;";
		$cross = "&#10008;";
	}
	else
	{
		$submit = FALSE;
	}

//}
?>
<div class="round1">
  <h2>Rownd Un: Robotiaid Ffuglennol mewn Ffilmiau</h2>
  <h3>Enwch y Robot a'r Ffilm</h3>
  <p>Isod mae llun 6 robot gwahanol o ffilmiau amrywiol. Rydym yn chwilio am enw'r robot a theitl y ffilm yr ymddangosodd ynddo.</p>
  <div class="gridQ1">
    <div class="question1">
      <center>
        <img src="./Images/q1.jpg" alt="Uned robot gwyn llyfn sy'n hofran ac mae ganddo freichiau crwm tebyg i adenydd a phen sydd &acirc; sgrin ddu wedi'i goleuo &acirc; dau lygad glas." height="300rem">
        <br>
        Enw'r Robot: <input id="q1a" name="q1a" type="text" <?php echo setValue("q1a");?>> <?php echo ($submit && checkCorrect("q1a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q1b" name="q1b" type="text" <?php echo setValue("q1b");?>>  <?php echo ($submit && checkCorrect("q1b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question2">
      <center>
        <img src="./Images/q2.jpg" alt="Robot sff&ecirc;r lliw du ac arian, ac mae ganddo ben sy'n aros ar y top wrth i'r corff crwn rowlio ar draws y tir." height="300rem">
        <br>
        Enw'r Robot: <input id="q2a" name="q2a" type="text" <?php echo setValue("q2a");?>>  <?php echo ($submit && checkCorrect("q2a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q2b" name="q2b" type="text"<?php echo setValue("q2b");?>>  <?php echo ($submit && checkCorrect("q2b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question3">
      <center>
        <img src="../../../ImageLibrary\CompSci\Robotics\PubQuiz\q3.jpg" alt="Robot ar ffurf ddynol sydd &acirc; 'chroen'/casyn gwyn a llygaid glas." height="300rem">
        <br>
        Enw'r Robot: <input id="q3a" name="q3a" type="text" <?php echo setValue("q3a");?>>  <?php echo ($submit && checkCorrect("q3a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q3b" name="q3b" type="text" <?php echo setValue("q3b");?>>  <?php echo ($submit && checkCorrect("q3b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question4">
      <center>
        <img src="./Images/q4.jpg" alt="Robot milwrol sydd &acirc; thraciau i symud arnynt ac sydd &acirc; sawl system arfau. Mae ganddo ben hirsgwar sy'n cynnwys dau lygad camera crwn, stribed o olau i'r geg a fflapiau sy'n gweithredu fel aeliau ar gyfer mynegiant wyneb amrywiol." height="300rem">
        <br>
        Enw'r Robot: <input id="q4a" name="q4a" type="text" <?php echo setValue("q4a");?>>  <?php echo ($submit && checkCorrect("q4a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q4b" name="q4b" type="text" <?php echo setValue("q4b");?>> <?php echo ($submit && checkCorrect("q4b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question5">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q5.jpg" alt="Robot gwyn ar ffurf ddynol, gyda'i gymalau yn ddu. Mae'r pen yn sff&ecirc;r mawr sy'n anghymesur &acirc; gweddill ei gorff. Mae ganddo lygaid sydd bob amser yn edrych yn drist." height="300rem">
        <br>
        Enw'r Robot: <input id="q5a" name="q5a" type="text" <?php echo setValue("q5a");?>> <?php echo ($submit && checkCorrect("q5a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q5b" name="q5b" type="text" <?php echo setValue("q5b");?>> <?php echo ($submit && checkCorrect("q5b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question6">
      <center>
        <img src="./Images/q6.jpg" alt="Robot arall sy'n seiliedig ar y corff dynol, er bod gan y corff hwn gorff sfferig ac mae wedi'i lunio o blatiau efydd wedi'u bolltio at ei gilydd. Mae'n edrych fel robot o oes Agerstalwm Fictoraidd, er i'r ffilm y mae ynddi gael ei ffilmio ymhell cyn bathu'r term Agerstalwm (Steampunk)." height="300rem">
        <br>
        Enw'r Robot: <input id="q6a" name="q6a" type="text" <?php echo setValue("q6a");?>> <?php echo ($submit && checkCorrect("q6a"))? $tick : $cross; ?>
        <br>
        Teitl y Ffilm: <input id="q6b" name="q6b" type="text" <?php echo setValue("q6b");?>> <?php echo ($submit && checkCorrect("q6b"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>Emoji Teitlau Ffilm</h3>
  <p>Rydym wedi defnyddio cyfuniadau emoji i gynrychioli teitlau ffilmiau gwahanol. Beth ydyn nhw?</p>
  <p class="workshopQuestion">Enghraifft: <img src="./Images/egEmoji.jpg" alt="Emoji seren wedi'i ddilyn gan emoji cleddyf wedi'u croesi">= Star Wars </p>
  <div class="gridQ2">
    <div class="question7">
      <center>
        <img src="./Images/q7.jpg" alt="Emoji robot wedi'i ddilyn gan emoji plismon" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q7" name="q7" type="text" <?php echo setValue("q7");?>> <?php echo ($submit && checkCorrect("q7"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question8">
      <center>
        <img src="./Images/q8.jpg" alt="Emoji cyllell wedi'i ddilyn gan emoji person yn rhedeg" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q8" name="q8" type="text" <?php echo setValue("q8");?>> <?php echo ($submit && checkCorrect("q8"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question9">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q9.jpg" alt="Saeth ar i fyny wedi'i dilyn gan emoji archarwr wedi'i ddilyn gan emoji y rhif 6" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q9" name="q9" type="text" <?php echo setValue("q9");?>> <?php echo ($submit && checkCorrect("q9"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question10">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q10.jpg" alt="Emoji'r haul, wedi'i ddilyn gan emoji'r ddaear, wedi'i ddilyn gan emoji dyn yn sefyll, wedi'i ddilyn gan emoji arwydd rhybudd coch wythonglog" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q10" name="q10" type="text" <?php echo setValue("q10");?>> <?php echo ($submit && checkCorrect("q10"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question11">
      <center>
        <img src="./Images/q11.jpg" alt="Dau emoji cacen pen-blwydd wedi'u dilyn gan emoji'r rhif 100 ac yna emoji hen ddyn" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q11" name="q11" type="text" <?php echo setValue("q11");?>> <?php echo ($submit && checkCorrect("q11"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question12">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q12.jpg" alt="Emoji 'byddwch yn ddistaw' wedi'i ddilyn gan emoji person yn rhedeg" height="100rem">
        <br>
        Teitl y Ffilm: <input id="q12" name="q12" type="text" <?php echo setValue("q12");?>> <?php echo ($submit && checkCorrect("q12"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>Dyfyniadau o Ffilmiau</h3>
  <p>Yma, rydym yn chwilio am enw'r robot dan sylw, ac enw'r ffilm y mae'r dyfyniad ynddi.</p>
  <p class="quote">"He's a robot from the future. Living tissue over a metal skeleton"</p>
  Enw'r Robot: <input id="q13a" name="q13a" type="text" <?php echo setValue("q13a");?>> <?php echo ($submit && checkCorrect("q13a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q13b" name="q13b" type="text" <?php echo setValue("q13b");?>> <?php echo ($submit && checkCorrect("q13b"))? $tick : $cross; ?>
  <p class="quote">"Half the people here wanna reprogram you. The other half wanna put a hole in your head"</p>
  Enw'r Robot: <input id="q14a" name="q14a" type="text" <?php echo setValue("q14a");?>> <?php echo ($submit && checkCorrect("q14a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q14b" name="q14b" type="text" <?php echo setValue("q14b");?>> <?php echo ($submit && checkCorrect("q14b"))? $tick : $cross; ?>
  <p class="quote">"You're made of metal, but you have feelings, and you think about things, and that means you have a soul. And souls don't die."</p>
  Enw'r Robot: <input id="q15a" name="q15a" type="text" <?php echo setValue("q15a");?>> <?php echo ($submit && checkCorrect("q15a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q15b" name="q15b" type="text" <?php echo setValue("q15b");?>> <?php echo ($submit && checkCorrect("q15b"))? $tick : $cross; ?>
  <p class="quote">"What actually happened was we were working on him one day and suddenly he is struck by lightning. And, from this moment on, he's having a mind of his own. So, the government tried to destroy him so he ran away."</p>
  Enw'r Robot: <input id="q16a" name="q16a" type="text" <?php echo setValue("q16a");?>> <?php echo ($submit && checkCorrect("q16a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q16b" name="q16b" type="text" <?php echo setValue("q16b");?>> <?php echo ($submit && checkCorrect("q16b"))? $tick : $cross; ?>
  <p class="quote">"I may be synthetic, but I'm not stupid."</p>
  Enw'r Robot: <input id="q17a" name="q17a" type="text" <?php echo setValue("q17a");?>> <?php echo ($submit && checkCorrect("q17a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q17b" name="q17b" type="text" <?php echo setValue("q17b");?>> <?php echo ($submit && checkCorrect("q17b"))? $tick : $cross; ?>
  <p class="quote">"I am only a machine. So I can not be sorry or happy, no matter what happens."</p>
  Enw'r Robot: <input id="q18a" name="q18a" type="text" <?php echo setValue("q18a");?>> <?php echo ($submit && checkCorrect("q18a"))? $tick : $cross; ?>
  <br>
  Teitl y Ffilm: <input id="q18b" name="q18b" type="text" <?php echo setValue("q18b");?>> <?php echo ($submit && checkCorrect("q18b"))? $tick : $cross; ?>
</div>
<div class="round2">
  <h2>Rownd Dau: Robotiaid Ffuglennol mewn Llenyddiaeth</h2>
  <h3>Pwy wnaeth ei ysgrifennu?</h3>
  <p>Yn yr adran hon, rydym yn chwilio am yr awdur a theitl y stori berthnasol.</p>
  <p class="quote">Daeth tair rheol roboteg (three laws of robotics) o'r stori...</p>
  Enw'r Awdur: <input id="q19a" name="q19a" type="text" <?php echo setValue("q19a");?>> <?php echo ($submit && checkCorrect("q19a"))? $tick : $cross; ?>
  <br>
  Teitl y Stori Gwreiddiol <input id="q19b" name="q19b" type="text" <?php echo setValue("q19b");?>> <?php echo ($submit && checkCorrect("q19b"))? $tick : $cross; ?>
  <p class="quote">Daeth y ffilm 'Blade Runner' o...</p>
  Enw'r Awdur: <input id="q20a" name="q20a" type="text" <?php echo setValue("q20a");?>> <?php echo ($submit && checkCorrect("q20a"))? $tick : $cross; ?>
  <br>
  Teitl y Llyfr Gwreiddiol <input id="q20b" name="q20b" type="text" <?php echo setValue("q20b");?>> <?php echo ($submit && checkCorrect("q20b"))? $tick : $cross; ?>
  <p class="quote">Daeth Zat (y robot o blaned Mawrth) o'r llyfr...</p>
  Enw'r Awdur: <input id="q21a" name="q21a" type="text" <?php echo setValue("q21a");?>> <?php echo ($submit && checkCorrect("q21a"))? $tick : $cross; ?>
  <br>
  Teitl y Llyfr Gwreiddiol <input id="q21b" name="q21b" type="text" <?php echo setValue("q21b");?>> <?php echo ($submit && checkCorrect("q21b"))? $tick : $cross; ?>
  <p class="quote">Tua 1972 ysgrifennwyd am robotiaid hardd, ufudd yn cymryd lle merched...</p>
  Enw'r Awdur: <input id="q22a" name="q22a" type="text" <?php echo setValue("q22a");?>> <?php echo ($submit && checkCorrect("q22a"))? $tick : $cross; ?>
  <br>
  Teitl y Llyfr Gwreiddiol <input id="q22b" name="q22b" type="text" <?php echo setValue("q22b");?>> <?php echo ($submit && checkCorrect("q22b"))? $tick : $cross; ?>
  <p class="quote">"I'm sorry, Dave. I'm afraid I can't do that." Mae hwn yn ddyfyniad o...</p>
  Enw'r Awdur: <input id="q23a" name="q23a" type="text" <?php echo setValue("q23a");?>> <?php echo ($submit && checkCorrect("q23a"))? $tick : $cross; ?>
  <br>
  Teitl y Llyfr Gwreiddiol <input id="q23b" name="q23b" type="text" <?php echo setValue("q23b");?>> <?php echo ($submit && checkCorrect("q23b"))? $tick : $cross; ?>
  <br>
  <h3>Cwestiwn bonws</h3>
  <p class="quote">Pa fasnachfraint (franchise) a roddodd Ultron inni a pha arch-arwr llyfrau comig a oedd wedi'i greu yn wreiddiol?</p>
  Masnachfraint: <input id="q24a" name="q24a" type="text" <?php echo setValue("q24a");?>> <?php echo ($submit && checkCorrect("q24a"))? $tick : $cross; ?>
  <br>
  Arch-arwr: <input id="q24b" name="q24b" type="text" <?php echo setValue("q24b");?>> <?php echo ($submit && checkCorrect("q24b"))? $tick : $cross; ?>
</div>
<div class="round3">
  <h2>Rownd Tri: Robotiaid go iawn</h2>
  <h3>Enwch y Robot</h3>
  <p>Enwch y robot sydd ym mhob llun:</p>
  <div class="gridQ3">
    <div class="question25">
      <center>
        <img src="./Images/q25.jpg" alt="Robot gwyn mawr ar ffurf ddynol ond gyda phen tedi b&ecirc;r yn cario claf yn ei freichiau hir" height="300rem">
        <br>
        Enw'r Robot: <input id="q25" name="q25" type="text" <?php echo setValue("q25");?>> <?php echo ($submit && checkCorrect("q25"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question26">
      <center>
        <img src="./Images/q26.jpg" alt="Ci robot arian sydd &acirc; sgrin ddu i ddangos mynegiant wyneb" height="300rem">
        <br>
        Enw'r Robot: <input id="q26" name="q26" type="text" <?php echo setValue("q26");?>> <?php echo ($submit && checkCorrect("q26"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question27">
      <center>
        <img src="./Images/q27.jpg" alt="Stwcyn o robot ar ffurf ddynol sy'n gallu neidio, rhedeg a dringo grisiau." height="300rem">
        <br>
        Enw'r Robot: <input id="q27" name="q27" type="text" <?php echo setValue("q27");?>> <?php echo ($submit && checkCorrect("q27"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question28">
      <center>
        <img src="./Images/q28.jpg" alt="Robot ar ffurf ddynol sydd wedi'i ddylunio i efelychu plentyn ifanc o ran symudiad ac ymddangosiad. Mae wedi'i osod ar ffr&acirc;m gan fod y traed yn rhy fach i gerdded arnynt." height="300rem">
        <br>
        Enw'r Robot: <input id="q28" name="q28" type="text" <?php echo setValue("q28");?>> <?php echo ($submit && checkCorrect("q28"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question29">
      <center>
        <img src="./Images/q29.jpg" alt="Robot melyn a du ar bedair coes sy'n gallu tramwyo ar bob math o dir." height="300rem">
        <br>
        Enw'r Robot: <input id="q29" name="q29" type="text" <?php echo setValue("q29");?>> <?php echo ($submit && checkCorrect("q29"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question30">
      <center>
        <img src="./Images/q30.jpg" alt="Robot llwyd anferth durblatiog sydd &acirc; KR 01 wedi'i baentio ar un ysgwydd. Mae'n llawer talach na'r bobl o'i gwmpas yn achlysur ei ddadorchuddio." height="300rem">
        <br>
        Enw'r Robot: <input id="q30" name="q30" type="text" <?php echo setValue("q30");?>> <?php echo ($submit && checkCorrect("q30"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>Gwir neu anwir</h2>
    <p>Ar gyfer y rhan hon, rhaid i chi nodi a yw'r datganiadau isod yn wir neu'n gau</p>
    <p class="quote">Gellir ystyried bod peiriant golchi dillad modern yn robot</p>
    <p>
      <input id="q31t" name="q31" value="true" type="radio" <?php echo (isset($_POST["q31"]) && $_POST["q31"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q31f" name="q31" value="false" type="radio" <?php echo (isset($_POST["q31"]) && $_POST["q31"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q31"))? $tick : $cross; ?>
    </p>
    <p class="quote">Yn ôl y sôn cafodd y robot cyntaf ei adeiladu yn 1495</p>
    <p>
      <input id="q32t" name="q32" value="true" type="radio" <?php echo (isset($_POST["q32"]) && $_POST["q32"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q32f" name="q32" value="false" type="radio" <?php echo (isset($_POST["q32"]) && $_POST["q32"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q32"))? $tick : $cross; ?>
    </p>
    <p class="quote">Daw'r gair robot o'r gair Tsieceg am 'lafur gorfodol'</p>
    <p>
      <input id="q33t" name="q33" value="true" type="radio" <?php echo (isset($_POST["q33"]) && $_POST["q33"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q33f" name="q33" value="false" type="radio" <?php echo (isset($_POST["q33"]) && $_POST["q33"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q33"))? $tick : $cross; ?>
    </p>
    <p class="quote">Roedd robotiaid ym mytholeg y Groegiaid</p>
    <p>
      <input id="q34t" name="q34" value="true" type="radio" <?php echo (isset($_POST["q34"]) && $_POST["q34"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q34f" name="q34" value="false" type="radio" <?php echo (isset($_POST["q34"]) && $_POST["q34"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q34"))? $tick : $cross; ?>
    </p>
    <p class="quote">Does neb erioed wedi cael ei ladd gan robot</p>
    <p>
      <input id="q35t" name="q35" value="true" type="radio" <?php echo (isset($_POST["q35"]) && $_POST["q35"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q35f" name="q35" value="false" type="radio" <?php echo (isset($_POST["q35"]) && $_POST["q35"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q35"))? $tick : $cross; ?>
    </p>
    <p class="quote">Roedd robotiaid ar gyfres wreiddiol Robot Wars</p>
    <p>
      <input id="q36t" name="q36" value="true" type="radio" <?php echo (isset($_POST["q36"]) && $_POST["q36"]=="true")?"checked": "";?>>Gwir
      <br>
      <input id="q36f" name="q36" value="false" type="radio" <?php echo (isset($_POST["q36"]) && $_POST["q36"]=="false")?"checked": "";?>>Gau
      <?php echo ($submit && checkCorrect("q36"))? $tick : $cross; ?>
    </p>
    <h3>Torri Record</h3>
    <p>Mae'r cwestiynau isod yn ymwneud &acirc; robotiaid yn curo recordiau byd Guinness (yn gywir ar adeg ysgrifennu hwn – Mehefin 2020) . Derbynnir atebion rhifau o fewn 5%.</p>
    <p class="quote">Beth yw'r pellter pellaf y mae robot wedi'i deithio mewn byd arall? (mewn km)</p>
    <p>Ateb: <input id="q37" name="q37" type="text" <?php echo setValue("q37");?>> <?php echo ($submit && checkCorrect("q37"))? $tick : $cross; ?></p>
    <p class="quote">RoboBee gan Harvard Microrobotics yw'r robot lleiaf ei faint ar dennyn sy'n hedfan – gan ei fesur mewn gronynnau reis, pa mor drwm ydyw?</p>
    <p>Ateb: <input id="q38" name="q38" type="text" <?php echo setValue("q38");?>> <?php echo ($submit && checkCorrect("q38"))? $tick : $cross; ?></p>
    <p class="quote">Sawl metr o daldra yw MONONOFU, robot dynolffurf talaf y byd?</p>
    <p>Ateb: <input id="q39" name="q39" type="text" <?php echo setValue("q39");?>> <?php echo ($submit && checkCorrect("q39"))? $tick : $cross; ?></p>
    <p class="quote">Yn 2016 sawl robot gafodd eu defnyddio i dorri record y byd am gydsymud gyda'i gilydd wrth ddawnsio am fwy na munud?</p>
    <p>Ateb: <input id="q40" name="q40" type="text" <?php echo setValue("q40");?>> <?php echo ($submit && checkCorrect("q40"))? $tick : $cross; ?></p>
    <p class="quote">Sawl km oedd y daith hiraf ar y ddaear mewn cerbyd awtonomaidd, heb yrrwr?</p>
    <p>Ateb: <input id="q41" name="q41" type="text" <?php echo setValue("q41");?>> <?php echo ($submit && checkCorrect("q41"))? $tick : $cross; ?></p>
    <p class="quote">Yn 2016 gosododd Sub1 Reloaded record y byd am y Robot cyflymaf i ddatrys Rubik, mewn faint o amser?</p>
    <p>Ateb: <input id="q42" name="q42" type="text" <?php echo setValue("q42");?>> <?php echo ($submit && checkCorrect("q42"))? $tick : $cross; ?></p>
    <h3>Robot Wars</h3>
    <p>Enwch y 'robotiaid' canlynol o gyfres deledu y BBC <a class="quote">Robot Wars</a>.</p>
    <div class="gridQ4">
      <div class="question43">
        <center>
          <img src="./Images/q43.jpg" alt="Un o robotiaid y tŷ. Mae ganddo swch eira ar y blaen a sgŵp tarw dur ar y cefn." height="300rem">
          <br>
          Enw: <input id="q43" name="q43" type="text" <?php echo setValue("q43");?>> <?php echo ($submit && checkCorrect("q43"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question44">
        <center>
          <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q44.jpg" alt="Robot gwyn si&acirc;p lletem (wedge) ac mae ganddo streipiau du ar un pen a decalau ar batrwm sgwariau ar y pen arall." height="300rem">
          <br>
          Enw: <input id="q44" name="q44" type="text" <?php echo setValue("q44");?>> <?php echo ($submit && checkCorrect("q44"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question45">
        <center>
          <img src="./Images/q45.jpg" alt="Robot du sydd &acirc; decalau neon gwyrdd, dwy olwyn felen fawr sy'n caniatáu iddo redeg y naill ffordd neu'r llall, a llafn sy'n troelli ar y blaen." height="300rem">
          <br>
          Enw: <input id="q45" name="q45" type="text" <?php echo setValue("q45");?>> <?php echo ($submit && checkCorrect("q45"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question46">
        <center>
          <img src="./Images/q46.jpg" alt="Robot metal arian sgleiniog sy'n rhedeg ar 4 olwyn fach. Mae ganddo bigau ar draws rhannau'r injan yn ogystal &acirc; disg arian a du mawr sy'n troelli ac wedi'i ffitio &acirc; llafnau metel coch." height="300rem">
          <br>
          Enw: <input id="q46" name="q46" type="text" <?php echo setValue("q46");?>> <?php echo ($submit && checkCorrect("q46"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question47">
        <center>
          <img src="./Images/q47.jpg" alt="Robot coch a melyn ar si&acirc;p lletem ac sydd &acirc; phwniwr er mwyn ymunioni a chodi ei hunan." height="300rem">
          <br>
          Enw: <input id="q47" name="q47" type="text" <?php echo setValue("q47");?>> <?php echo ($submit && checkCorrect("q47"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question48">
        <center>
          <img src="./Images/q48.jpg" alt="Robot sydd &acirc; chrafanc/pig metelaidd mawr. Mae'n isel iawn at y tir, ac mae ganddo ramp sy'n cyrraedd gafael y pinsiwr a phedair olwyn las fach." height="300rem">
          <br>
          Enw: <input id="q48" name="q48" type="text" <?php echo setValue("q48");?>> <?php echo ($submit && checkCorrect("q48"))? $tick : $cross; ?>
        </center>
      </div>
    </div>
  </div>
  <div class="round4">
    <h2>Carioci Robotiaida</h2>
    <p>Mae'r rownd olaf hwyliog hon yn ceisio adnabod y robot/android/AI sy'n canu'r 5 g&acirc;n ganlynol.</p>
    <p class="quote">C&acirc;n 1:</p>
    <audio controls>
      <source src="./Sounds/q49.mp3" alt="Alaw wedi'i llunio o bîpiau cyfrifiadur a bysedd yn clicio gyda rhywun yn canu 'Life-forms, you tiny little life-forms, you precious little life-forms, where are you?'" type="audio/mp3">
    </audio>
    <p>Enw'r robot/android/AI sy'n canu: <input id="q49" name="q49" type="text" <?php echo setValue("q49");?>> <?php echo ($submit && checkCorrect("q49"))? $tick : $cross; ?></p>
    <p class="quote">C&acirc;n 2:</p>
    <audio controls>
      <source src="./Sounds/q50.mp3" alt="Robot yn hymian i Symffoni Rhif 9 Beethoven ('Awdl i Lawenydd/Ode to Joy')" type="audio/mp3">
    </audio>
    <p>Enw'r robot/android/AI sy'n canu: <input id="q50" name="q50" type="text" <?php echo setValue("q50");?>> <?php echo ($submit && checkCorrect("q50"))? $tick : $cross; ?></p>
    <p class="quote">C&acirc;n 3:</p>
    <audio controls>
      <source src="./Sounds/q51.mp3" alt="Llais cyfrifiadurol gwrywaidd dwfn iawn yn canu 'Daisy, Daisy' yn araf iawn" type="audio/mp3">
    </audio>
    <p>Enw'r robot/android/AI sy'n canu: <input id="q51" name="q51" type="text" <?php echo setValue("q51");?>> <?php echo ($submit && checkCorrect("q51"))? $tick : $cross; ?></p>
    <p class="quote">C&acirc;n 4:</p>
    <audio controls>
      <source src="./Sounds/q52.mp3" alt="Llais cyfrifiadurol benywaidd yn canu c&acirc;n sy'n cynnwys y geiriau: 'Anyway, this cake is great, so delicious and moist' " type="audio/mp3">
    </audio>
    <p>Enw'r robot/android/AI sy'n canu: <input id="q52" name="q52" type="text" <?php echo setValue("q52");?>> <?php echo ($submit && checkCorrect("q52"))? $tick : $cross; ?></p>
    <p class="quote">C&acirc;n 5:</p>
    <audio controls>
      <source src="./Sounds/q53.mp3" alt="C&acirc;n Queen 'I want to Break Free' wedi'i chanu drwy syntheseisydd llais. " type="audio/mp3">
    </audio>
    <p>Enw'r robot/android/AI sy'n canu: <input id="q53" name="q53" type="text" <?php echo setValue("q53");?>> <?php echo ($submit && checkCorrect("q53"))? $tick : $cross; ?></p>
  </div>
   <input type="submit" name="submit" value="Cyflwyno">
  </form>

  <?php
	/*
	  if($submit){
		echo printCorrectAnswers();
	  }
	 */
  ?>
    <div>
      <br>
      <p><center><button onclick="goBack()">Cartref</button></center></p>
    </div>
  </body>
  </html>
