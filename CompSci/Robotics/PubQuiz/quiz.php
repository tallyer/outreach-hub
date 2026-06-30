<!doctype html>
<html>
<heading>
  <title>Robot Quiz</title>
  <link rel="stylesheet" href="./quiz.css">
  <script>
    function goBack() {
      window.location.href="../../homePage.html";
    }
  </script>
</heading>
<body>
  <div>
    <img class="aberLogo" src="../../../Images/AberLogo.png" width="35%">
  </div>
  <div class="lang">
  <p><a class="langTab" href="./quizCy.php">Cymraeg</a></p>
  </div>
<div class="blurb">
  <h1>General Knowledge Quiz: Robots</h1>
  <p>This quiz was first used as our online 'pub-quiz' for Robotics Week 2020. It features sections on robots in literature, film and reality. It is a fun and challenging group activity.</p>
</div>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">

<?php
//print_r($_POST);
//if(isset($_POST['submit']))
//{
	include 'score.php';
	if ($_SERVER["REQUEST_METHOD"] == "POST"){
		$submit = TRUE;
		echo "<p>Your score is " . countCorrect() . " out of " . count($answers) . "</p>";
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
  <h2>Round One: Fictional Robots in Film</h2>
  <h3>Name that Robot and Film</h3>
  <p>Below are the images of 6 different robots from various movies. We are looking for the name of the robot and the title of the film in which it featured.</p>
  <div class="gridQ1">
    <div class="question1">
      <center>
        <img src="./Images/q1.jpg" alt="A hovering white smooth robot unit with curved flipper-like arms and a head with a black screen lit with two blue eyes" height="300rem">
        <br>
        Robot's Name: <input id="q1a" name="q1a" type="text" <?php echo setValue("q1a");?>> <?php echo ($submit && checkCorrect("q1a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q1b" name="q1b" type="text" <?php echo setValue("q1b");?>>  <?php echo ($submit && checkCorrect("q1b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question2">
      <center>
        <img src="./Images/q2.jpg" alt="A black and silver sphere robot with a head unit that remains on top as it rolls across the terrain" height="300rem">
        <br>
        Robot's Name: <input id="q2a" name="q2a" type="text" <?php echo setValue("q2a");?>>  <?php echo ($submit && checkCorrect("q2a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q2b" name="q2b" type="text"<?php echo setValue("q2b");?>>  <?php echo ($submit && checkCorrect("q2b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question3">
      <center>
        <img src="../../../ImageLibrary\CompSci\Robotics\PubQuiz\q3.jpg" alt="A humanoid robot with translucent white 'skin'/casing and blue eyes" height="300rem">
        <br>
        Robot's Name: <input id="q3a" name="q3a" type="text" <?php echo setValue("q3a");?>>  <?php echo ($submit && checkCorrect("q3a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q3b" name="q3b" type="text" <?php echo setValue("q3b");?>>  <?php echo ($submit && checkCorrect("q3b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question4">
      <center>
        <img src="./Images/q4.jpg" alt="A military robot that runs on tracks with multiple weaponry systems. It has a head made up of two circular camera eyes, a light strip for the mouth and flaps that act as eyebrows to give various expressions" height="300rem">
        <br>
        Robot's Name: <input id="q4a" name="q4a" type="text" <?php echo setValue("q4a");?>>  <?php echo ($submit && checkCorrect("q4a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q4b" name="q4b" type="text" <?php echo setValue("q4b");?>> <?php echo ($submit && checkCorrect("q4b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question5">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q5.jpg" alt="A white with black joints humanoid robot. The head is a large sphere out of proportion with the rest. Has eyes that constantly appear miserable." height="300rem">
        <br>
        Robot's Name: <input id="q5a" name="q5a" type="text" <?php echo setValue("q5a");?>> <?php echo ($submit && checkCorrect("q5a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q5b" name="q5b" type="text" <?php echo setValue("q5b");?>> <?php echo ($submit && checkCorrect("q5b"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question6">
      <center>
        <img src="./Images/q6.jpg" alt="Another humanoid based robot, though this one has a spherical body and is made up of bronze plates bolted together. Has the appearance of a Steampunk Victorian era robot, although the movie it is in was filmed long before the phrase Steampunk was coined." height="300rem">
        <br>
        Robot's Name: <input id="q6a" name="q6a" type="text" <?php echo setValue("q6a");?>> <?php echo ($submit && checkCorrect("q6a"))? $tick : $cross; ?>
        <br>
        Movie Title: <input id="q6b" name="q6b" type="text" <?php echo setValue("q6b");?>> <?php echo ($submit && checkCorrect("q6b"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>Emoji Movie Titles</h3>
  <p>We have used a variety of emoji to represent different movie titles. What are they?</p>
  <p class="workshopQuestion">Example: <img src="./Images/egEmoji.jpg" alt="A star emoji followed by a crossed swords emoji">= Star Wars </p>
  <div class="gridQ2">
    <div class="question7">
      <center>
        <img src="./Images/q7.jpg" alt="A robot emoji followed by a policeman emoji" height="100rem">
        <br>
        Movie Title: <input id="q7" name="q7" type="text" <?php echo setValue("q7");?>> <?php echo ($submit && checkCorrect("q7"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question8">
      <center>
        <img src="./Images/q8.jpg" alt="A knife emoji followed by a running person emoji" height="100rem">
        <br>
        Movie Title: <input id="q8" name="q8" type="text" <?php echo setValue("q8");?>> <?php echo ($submit && checkCorrect("q8"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question9">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q9.jpg" alt="An up arrow followed by a superhero emoji followed by the number 6" height="100rem">
        <br>
        Movie Title: <input id="q9" name="q9" type="text" <?php echo setValue("q9");?>> <?php echo ($submit && checkCorrect("q9"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question10">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q10.jpg" alt="A sun emoji, followed by an earth emoji, followed by a standing man emoji, followed by a octagonal red warning sign emoji" height="100rem">
        <br>
        Movie Title: <input id="q10" name="q10" type="text" <?php echo setValue("q10");?>> <?php echo ($submit && checkCorrect("q10"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question11">
      <center>
        <img src="./Images/q11.jpg" alt="Two birthday cake emojis followed by the number 100 and then a old man emoji" height="100rem">
        <br>
        Movie Title: <input id="q11" name="q11" type="text" <?php echo setValue("q11");?>> <?php echo ($submit && checkCorrect("q11"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question12">
      <center>
        <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q12.jpg" alt="A 'be quiet' emoji followed by a running person" height="100rem">
        <br>
        Movie Title: <input id="q12" name="q12" type="text" <?php echo setValue("q12");?>> <?php echo ($submit && checkCorrect("q12"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>Movie Quotes</h3>
  <p>Here, we are looking for the name of the robot being discussed, and the movie from which the quote comes from.</p>
  <p class="quote">"He's a robot from the future. Living tissue over a metal skeleton"</p>
  Robot's Name: <input id="q13a" name="q13a" type="text" <?php echo setValue("q13a");?>> <?php echo ($submit && checkCorrect("q13a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q13b" name="q13b" type="text" <?php echo setValue("q13b");?>> <?php echo ($submit && checkCorrect("q13b"))? $tick : $cross; ?>
  <p class="quote">"Half the people here wanna reprogram you. The other half wanna put a hole in your head"</p>
  Robot's Name: <input id="q14a" name="q14a" type="text" <?php echo setValue("q14a");?>> <?php echo ($submit && checkCorrect("q14a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q14b" name="q14b" type="text" <?php echo setValue("q14b");?>> <?php echo ($submit && checkCorrect("q14b"))? $tick : $cross; ?>
  <p class="quote">"You're made of metal, but you have feelings, and you think about things, and that means you have a soul. And souls don't die."</p>
  Robot's Name: <input id="q15a" name="q15a" type="text" <?php echo setValue("q15a");?>> <?php echo ($submit && checkCorrect("q15a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q15b" name="q15b" type="text" <?php echo setValue("q15b");?>> <?php echo ($submit && checkCorrect("q15b"))? $tick : $cross; ?>
  <p class="quote">"What actually happened was we were working on him one day and suddenly he is struck by lightning. And, from this moment on, he's having a mind of his own. So, the government tried to destroy him so he ran away."</p>
  Robot's Name: <input id="q16a" name="q16a" type="text" <?php echo setValue("q16a");?>> <?php echo ($submit && checkCorrect("q16a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q16b" name="q16b" type="text" <?php echo setValue("q16b");?>> <?php echo ($submit && checkCorrect("q16b"))? $tick : $cross; ?>
  <p class="quote">"I may be synthetic, but I'm not stupid."</p>
  Robot's Name: <input id="q17a" name="q17a" type="text" <?php echo setValue("q17a");?>> <?php echo ($submit && checkCorrect("q17a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q17b" name="q17b" type="text" <?php echo setValue("q17b");?>> <?php echo ($submit && checkCorrect("q17b"))? $tick : $cross; ?>
  <p class="quote">"I am only a machine. So I can not be sorry or happy, no matter what happens."</p>
  Robot's Name: <input id="q18a" name="q18a" type="text" <?php echo setValue("q18a");?>> <?php echo ($submit && checkCorrect("q18a"))? $tick : $cross; ?>
  <br>
  Movie Title: <input id="q18b" name="q18b" type="text" <?php echo setValue("q18b");?>> <?php echo ($submit && checkCorrect("q18b"))? $tick : $cross; ?>
</div>
<div class="round2">
  <h2>Round Two: Fictional Robots in Literature</h2>
  <h3>Who Wrote It?</h3>
  <p>In this section, we are looking for the author and story title referred to.</p>
  <p class="quote">The three laws of robotics came from...</p>
  Author's Name: <input id="q19a" name="q19a" type="text" <?php echo setValue("q19a");?>> <?php echo ($submit && checkCorrect("q19a"))? $tick : $cross; ?>
  <br>
  Original Story Title: <input id="q19b" name="q19b" type="text" <?php echo setValue("q19b");?>> <?php echo ($submit && checkCorrect("q19b"))? $tick : $cross; ?>
  <p class="quote">The movie 'Blade Runner' came from...</p>
  Author's Name: <input id="q20a" name="q20a" type="text" <?php echo setValue("q20a");?>> <?php echo ($submit && checkCorrect("q20a"))? $tick : $cross; ?>
  <br>
  Original Book Title: <input id="q20b" name="q20b" type="text" <?php echo setValue("q20b");?>> <?php echo ($submit && checkCorrect("q20b"))? $tick : $cross; ?>
  <p class="quote">Zat the Martian Robot was from...</p>
  Author's Name: <input id="q21a" name="q21a" type="text" <?php echo setValue("q21a");?>> <?php echo ($submit && checkCorrect("q21a"))? $tick : $cross; ?>
  <br>
  Original Book Title: <input id="q21b" name="q21b" type="text" <?php echo setValue("q21b");?>> <?php echo ($submit && checkCorrect("q21b"))? $tick : $cross; ?>
  <p class="quote">Replacing women with beautiful, obedient robots was written about in 1972</p>
  Author's Name: <input id="q22a" name="q22a" type="text" <?php echo setValue("q22a");?>> <?php echo ($submit && checkCorrect("q22a"))? $tick : $cross; ?>
  <br>
  Original Book Title: <input id="q22b" name="q22b" type="text" <?php echo setValue("q22b");?>> <?php echo ($submit && checkCorrect("q22b"))? $tick : $cross; ?>
  <p class="quote">"I'm sorry, Dave. I'm afraid I can't do that." Is a quote from...</p>
  Author's Name: <input id="q23a" name="q23a" type="text" <?php echo setValue("q23a");?>> <?php echo ($submit && checkCorrect("q23a"))? $tick : $cross; ?>
  <br>
  Original Book Title: <input id="q23b" name="q23b" type="text" <?php echo setValue("q23b");?>> <?php echo ($submit && checkCorrect("q23b"))? $tick : $cross; ?>
  <br>
  <h3>Bonus Question</h3>
  <p class="quote">Which franchise gave us Ultron and which comic-book superhero originally created him?</p>
  Franchise: <input id="q24a" name="q24a" type="text" <?php echo setValue("q24a");?>> <?php echo ($submit && checkCorrect("q24a"))? $tick : $cross; ?>
  <br>
  Superhero: <input id="q24b" name="q24b" type="text" <?php echo setValue("q24b");?>> <?php echo ($submit && checkCorrect("q24b"))? $tick : $cross; ?>
</div>
<div class="round3">
  <h2>Round Three: Real Robots</h2>
  <h3>Name the Robot</h3>
  <p>Name the robot shown in each picture</p>
  <div class="gridQ3">
    <div class="question25">
      <center>
        <img src="./Images/q25.jpg" alt="A large white humanoid robot with the head of a teddy bear carrying a patient in its long arms" height="300rem">
        <br>
        Robot's Name: <input id="q25" name="q25" type="text" <?php echo setValue("q25");?>> <?php echo ($submit && checkCorrect("q25"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question26">
      <center>
        <img src="./Images/q26.jpg" alt="A silver robot dog with a black screen to display facial expressions" height="300rem">
        <br>
        Robot's Name: <input id="q26" name="q26" type="text" <?php echo setValue("q26");?>> <?php echo ($submit && checkCorrect("q26"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question27">
      <center>
        <img src="./Images/q27.jpg" alt="A short and chunky humanoid robot capable of jumping, running and climbing stairs" height="300rem">
        <br>
        Robot's Name: <input id="q27" name="q27" type="text" <?php echo setValue("q27");?>> <?php echo ($submit && checkCorrect("q27"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question28">
      <center>
        <img src="./Images/q28.jpg" alt="A humanoid robot designed to replicate a young child in movement and appearance. It is on a frame as the feet aretoo small to walk on." height="300rem">
        <br>
        Robot's Name: <input id="q28" name="q28" type="text" <?php echo setValue("q28");?>> <?php echo ($submit && checkCorrect("q28"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question29">
      <center>
        <img src="./Images/q29.jpg" alt="A yellow and black robot on four legs capable of all-terrain navigation." height="300rem">
        <br>
        Robot's Name: <input id="q29" name="q29" type="text" <?php echo setValue("q29");?>> <?php echo ($submit && checkCorrect("q29"))? $tick : $cross; ?>
      </center>
    </div>
    <div class="question30">
      <center>
        <img src="./Images/q30.jpg" alt="A giant grey armoured robot with KR 01 painted on one shoulder. It is much taller than the people surrounding it at the unveiling." height="300rem">
        <br>
        Robot's Name: <input id="q30" name="q30" type="text" <?php echo setValue("q30");?>> <?php echo ($submit && checkCorrect("q30"))? $tick : $cross; ?>
      </center>
    </div>
  </div>
  <h3>True of False</h2>
    <p>For this section you need to identify if the below statements are true or false</p>
    <p class="quote">A modern washing machine could be considered a robot</p>
    <p>
      <input id="q31t" name="q31" value="true" type="radio" <?php echo (isset($_POST["q31"]) && $_POST["q31"]=="true")?"checked": "";?>>True
      <br>
      <input id="q31f" name="q31" value="false" type="radio" <?php echo (isset($_POST["q31"]) && $_POST["q31"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q31"))? $tick : $cross; ?>
    </p>
    <p class="quote">The first robot was reportedly built in 1495</p>
    <p>
      <input id="q32t" name="q32" value="true" type="radio" <?php echo (isset($_POST["q32"]) && $_POST["q32"]=="true")?"checked": "";?>>True
      <br>
      <input id="q32f" name="q32" value="false" type="radio" <?php echo (isset($_POST["q32"]) && $_POST["q32"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q32"))? $tick : $cross; ?>
    </p>
    <p class="quote">The word robot came from the Czech word for 'forced labour'</p>
    <p>
      <input id="q33t" name="q33" value="true" type="radio" <?php echo (isset($_POST["q33"]) && $_POST["q33"]=="true")?"checked": "";?>>True
      <br>
      <input id="q33f" name="q33" value="false" type="radio" <?php echo (isset($_POST["q33"]) && $_POST["q33"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q33"))? $tick : $cross; ?>
    </p>
    <p class="quote">Robots featured in Greek Mythology</p>
    <p>
      <input id="q34t" name="q34" value="true" type="radio" <?php echo (isset($_POST["q34"]) && $_POST["q34"]=="true")?"checked": "";?>>True
      <br>
      <input id="q34f" name="q34" value="false" type="radio" <?php echo (isset($_POST["q34"]) && $_POST["q34"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q34"))? $tick : $cross; ?>
    </p>
    <p class="quote">No-one has been killed by a robot</p>
    <p>
      <input id="q35t" name="q35" value="true" type="radio" <?php echo (isset($_POST["q35"]) && $_POST["q35"]=="true")?"checked": "";?>>True
      <br>
      <input id="q35f" name="q35" value="false" type="radio" <?php echo (isset($_POST["q35"]) && $_POST["q35"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q35"))? $tick : $cross; ?>
    </p>
    <p class="quote">There were robots on the original series of Robot Wars</p>
    <p>
      <input id="q36t" name="q36" value="true" type="radio" <?php echo (isset($_POST["q36"]) && $_POST["q36"]=="true")?"checked": "";?>>True
      <br>
      <input id="q36f" name="q36" value="false" type="radio" <?php echo (isset($_POST["q36"]) && $_POST["q36"]=="false")?"checked": "";?>>False
      <?php echo ($submit && checkCorrect("q36"))? $tick : $cross; ?>
    </p>
    <h3>Record Breakers</h3>
    <p>The below questions are about Guiness World Records (correct at time of writing - June 2020) held by robots. Numeric answers within 5% accepted.</p>
    <p class="quote">What is the furthest distance a robot has travelled on another world? (in km)</p>
    <p>Answer: <input id="q37" name="q37" type="text" <?php echo setValue("q37");?>> <?php echo ($submit && checkCorrect("q37"))? $tick : $cross; ?></p>
    <p class="quote">RoboBee by Harvard Microrobotics is the smallest tethered flying robot, measuring in rice grains, how heavy is it?</p>
    <p>Answer: <input id="q38" name="q38" type="text" <?php echo setValue("q38");?>> <?php echo ($submit && checkCorrect("q38"))? $tick : $cross; ?></p>
    <p class="quote">MONONOFU is the world's tallest humanoid robot at how many metres tall?</p>
    <p>Answer: <input id="q39" name="q39" type="text" <?php echo setValue("q39");?>> <?php echo ($submit && checkCorrect("q39"))? $tick : $cross; ?></p>
    <p class="quote">In 2016 how many robots were used to break the world record for dancing in unison for over a minute? </p>
    <p>Answer: <input id="q40" name="q40" type="text" <?php echo setValue("q40");?>> <?php echo ($submit && checkCorrect("q40"))? $tick : $cross; ?></p>
    <p class="quote">The longest journey by an unmanned autonomous surface vehicle was how many km?</p>
    <p>Answer: <input id="q41" name="q41" type="text" <?php echo setValue("q41");?>> <?php echo ($submit && checkCorrect("q41"))? $tick : $cross; ?></p>
    <p class="quote">In 2016 Sub1 Reloaded set the world record for 'Fastest Robot to Solve a Rubik's Cube' in what time?</p>
    <p>Answer: <input id="q42" name="q42" type="text" <?php echo setValue("q42");?>> <?php echo ($submit && checkCorrect("q42"))? $tick : $cross; ?></p>
    <h3>Robot Wars</h3>
    <p>Name the following 'robots' from the BBC TV series <a class="quote">Robot Wars</a>.</p>
    <div class="gridQ4">
      <div class="question43">
        <center>
          <img src="./Images/q43.jpg" alt="One of the house robots. It has a snowplough on the front and bull-dozer scoop on the back." height="300rem">
          <br>
          Name: <input id="q43" name="q43" type="text" <?php echo setValue("q43");?>> <?php echo ($submit && checkCorrect("q43"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question44">
        <center>
          <img src="../../../ImageLibrary/CompSci/Robotics/PubQuiz/q44.jpg" alt="A wedge-shaped white robot with some black stripes and chequered decals" height="300rem">
          <br>
          Name: <input id="q44" name="q44" type="text" <?php echo setValue("q44");?>> <?php echo ($submit && checkCorrect("q44"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question45">
        <center>
          <img src="./Images/q45.jpg" alt="A black robot with neon green decals, two large yellow wheels that allow it to run either way up and a spinning blade on the front." height="300rem">
          <br>
          Name: <input id="q45" name="q45" type="text" <?php echo setValue("q45");?>> <?php echo ($submit && checkCorrect("q45"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question46">
        <center>
          <img src="./Images/q46.jpg" alt="A shiny silver, metallic robot that runs on 4 small wheels, has spikes across the engine compartment and sports a large silver and black spinning disc fitted with red metal blades." height="300rem">
          <br>
          Name: <input id="q46" name="q46" type="text" <?php echo setValue("q46");?>> <?php echo ($submit && checkCorrect("q46"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question47">
        <center>
          <img src="./Images/q47.jpg" alt="A red and yellow wedge-shaped robot with a self-righting flipper." height="300rem">
          <br>
          Name: <input id="q47" name="q47" type="text" <?php echo setValue("q47");?>> <?php echo ($submit && checkCorrect("q47"))? $tick : $cross; ?>
        </center>
      </div>
      <div class="question48">
        <center>
          <img src="./Images/q48.jpg" alt="A robot with a large metallic claw/beak. It has a very low ground clearance, a ramp into the pincher's range and four small blue wheels." height="300rem">
          <br>
          Name: <input id="q48" name="q48" type="text" <?php echo setValue("q48");?>> <?php echo ($submit && checkCorrect("q48"))? $tick : $cross; ?>
        </center>
      </div>
    </div>
  </div>
  <div class="round4">
    <h2>Robot Karaoke</h2>
    <p>This final, fun round is aimed at identifying the robot/android/AI singing the folowing 5 songs.</p>
    <p class="quote">Song 1:</p>
    <audio controls>
      <source src="./Sounds/q49.mp3" type="audio/mp3">
    </audio>
    <p>Name of robot/android/AI singing: <input id="q49" name="q49" type="text" <?php echo setValue("q49");?>> <?php echo ($submit && checkCorrect("q49"))? $tick : $cross; ?></p>
    <p class="quote">Song 2:</p>
    <audio controls>
      <source src="./Sounds/q50.mp3" type="audio/mp3">
    </audio>
    <p>Name of robot/android/AI singing: <input id="q50" name="q50" type="text" <?php echo setValue("q50");?>> <?php echo ($submit && checkCorrect("q50"))? $tick : $cross; ?></p>
    <p class="quote">Song 3:</p>
    <audio controls>
      <source src="./Sounds/q51.mp3" type="audio/mp3">
    </audio>
    <p>Name of robot/android/AI singing: <input id="q51" name="q51" type="text" <?php echo setValue("q51");?>> <?php echo ($submit && checkCorrect("q51"))? $tick : $cross; ?></p>
    <p class="quote">Song 4:</p>
    <audio controls>
      <source src="./Sounds/q52.mp3" type="audio/mp3">
    </audio>
    <p>Name of robot/android/AI singing: <input id="q52" name="q52" type="text" <?php echo setValue("q52");?>> <?php echo ($submit && checkCorrect("q52"))? $tick : $cross; ?></p>
    <p class="quote">Song 5:</p>
    <audio controls>
      <source src="./Sounds/q53.mp3" type="audio/mp3">
    </audio>
    <p>Name of robot/android/AI singing: <input id="q53" name="q53" type="text" <?php echo setValue("q53");?>> <?php echo ($submit && checkCorrect("q53"))? $tick : $cross; ?></p>
  </div>
   <input type="submit" name="submit" value="Submit">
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
      <p><center><button onclick="goBack()">Home</button></center></p>
    </div>
  </body>
  </html>
