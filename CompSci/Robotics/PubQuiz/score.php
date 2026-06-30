<?php

$answers=array( "q1a"=>"Eve", "q1b"=>"Wall-E",
				"q2a"=>"BB-9e", "q2b"=>"Star Wars Episode VIII: The Last Jedi",
				"q3a"=>"Sonny", "q3b"=>"I, Robot",
				"q4a"=>"Johnny-5", "q4b"=>"Short Circuit",
				"q5a"=>"Marvin the Paranoid Android", "q5b"=>"The Hitchhicker's Guide to the Galaxy",
				"q6a"=>"Tik-Tok", "q6b"=>"Return to Oz",
				"q7"=>"Robocop","q8"=>"Blade Runner","q9"=>"Big Hero 6","q10"=>"The Day the Earth Stood Still","q11"=>"Bicentennial Man","q12"=>"Silent Running",
				"q13a"=>"Terminator", "q13b"=>"Terminator 3: Rise of the Machines",
				"q14a"=>"K-S20", "q14b"=>"Star Wars: Rogue One",
				"q15a"=>"Iron Giant", "q15b"=>"Iron Giant",
				"q16a"=>"Johnny 5", "q16b"=>"Short Circuit 2",
				"q17a"=>"Bishop", "q17b"=>"Aliens",
				"q18a"=>"Tik-Tok", "q18b"=>"Return to Oz",
				"q19a"=>"Isaac Asimov", "q19b"=>"Runaround",
				"q20a"=>"Philip K. Dick", "q20b"=>"Do Androids Dream of Electric Sheep",
				"q21a"=>"John Wyndham", "q21b"=>"The Lost Machine",
				"q22a"=>"Ira Levine", "q22b"=>"The Stepford Wives",
				"q23a"=>"Arthur C. Clarke", "q23b"=>"2001: A Space Odyssey",
				"q24a"=>"Marvel", "q24b"=>"Ant-man",
				"q25"=>"RIBA II (aka ROBEAR)",
				"q26"=>"AIBO ERS-110",
				"q27"=>"Asimo",
				"q28"=>"iCub",
				"q29"=>"Spot",
				"q30"=>"Huratas",
				"q31"=>"true",
				"q32"=>"true",
				"q33"=>"true",
				"q34"=>"true",
				"q35"=>"false",
				"q36"=>"false",
				"q37"=>"45.16",
				"q38"=>"3",
				"q39"=>"8.46",
				"q40"=>"1372",
				"q41"=>"14703",
				"q42"=>"0.637",
				"q43"=>"Shunt",
				"q44"=>"Apollo",
				"q45"=>"Carbide",
				"q46"=>"Hypnodisc",
				"q47"=>"Firestorm",
				"q48"=>"Razer",
				"q49"=>"Data",
				"q50"=>"Cozmo",
				"q51"=>"HAL 9000",
				"q52"=>"GLaDOS",
				"q53"=>"Dalek Doris"
				);
				// "q14a"=>"", "q14b"=>"",

function checkCorrect($name)
{
	global $answers;
	$subAns = $_POST[$name];
	if(strcasecmp($subAns, $answers[$name])==0) {	//a==b
		//echo "comparing " . $subAns . " with " . $answers[$name];
		return TRUE;
	}
	else if(stripos($subAns, $answers[$name])!== false)	//a in b
	{
		return TRUE;
	}
	else if(strlen($subAns)>=4 && stripos($answers[$name], $subAns)!== false) //b in a
	{
		return TRUE;
	}
	else if(is_numeric($subAns) && is_numeric($answers[$name]))
	{
		$val = get_numeric($subAns);
		$ans = get_numeric($answers[$name]);
		$threshold = $ans *0.05;
		if($val >= ($ans - $threshold) && $val <= ($ans + $threshold))
		{
			return TRUE;
		}
		else
		{
			return FALSE;
		}
		
	}
	else{
		return FALSE;
	}
}

function countCorrect()
{
	global $answers;
	$count = 0;
	foreach($answers as $name=>$ans)
	{
		if(checkCorrect($name))
		{
			$count ++;
		}
	}
	return $count;
	
}



function setValue($name)
{
	if(isset($_POST[$name])){
		return "value=\"".$_POST[$name]."\"";
	}
}

function get_numeric($val) {
  if (is_numeric($val)) {
    return $val + 0;
  }
  return 0;
}

//Returns a string with an itemized list of all correct answers
function printCorrectAnswers()
{
	global $answers;
	$str = "<ol>";
	foreach($answers as $ans)
	{
		$str = $str . "<li>" . $ans . "</li>";
	}
	$str = $str."</ol>";
	return $str;
}

?>
