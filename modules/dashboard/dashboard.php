
<?php
// Tableau de bord principal pour la gestion minière
?>
<!DOCTYPE html>
<html lang="fr">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Dashboard - Gestion Minière</title>
	<link href="../../assets/css/theme.min.css" rel="stylesheet">
</head>
<body>
	<main class="main" id="top">
		<div class="container">
			<h1 class="mt-4 mb-4">Tableau de bord - Gestion Minière</h1>
			<div class="row g-3 mb-3">
				<div class="col-md-4">
					<div class="card">
						<div class="card-body">
							<h5>Employés</h5>
							<p class="display-6">120</p>
							<a href="../employes/employes.php">Voir la liste</a>
						</div>
					</div>
				</div>
				<div class="col-md-4">
					<div class="card">
						<div class="card-body">
							<h5>Matériel</h5>
							<p class="display-6">58</p>
							<a href="../materiel/materiel.php">Voir le matériel</a>
						</div>
					</div>
				</div>
				<div class="col-md-4">
					<div class="card">
						<div class="card-body">
							<h5>Production (T/mois)</h5>
							<p class="display-6">2 500</p>
							<a href="../production/production.php">Voir la production</a>
						</div>
					</div>
				</div>
			</div>
			<div class="row g-3 mb-3">
				<div class="col-md-6">
					<div class="card">
						<div class="card-header">Projets en cours</div>
						<div class="card-body">
							<ul>
								<li>Extension du site minier - 75% terminé</li>
								<li>Maintenance machines - 50% terminé</li>
								<li>Formation sécurité - 30% terminé</li>
							</ul>
						</div>
					</div>
				</div>
				<div class="col-md-6">
					<div class="card">
						<div class="card-header">Activité récente</div>
						<div class="card-body">
							<ul>
								<li>Nouvel employé ajouté : Jean Dupont</li>
								<li>Machine excavatrice réparée</li>
								<li>Rapport de production mensuel généré</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
			<div class="row g-3 mb-3">
				<div class="col-md-8">
					<div class="card">
						<div class="card-header">Calendrier</div>
						<div class="card-body">
							<p>Prochaine réunion : 25/09/2025 à 10h</p>
							<p>Maintenance prévue : 30/09/2025</p>
						</div>
					</div>
				</div>
				<div class="col-md-4">
					<div class="card">
						<div class="card-header">Tâches à faire</div>
						<div class="card-body">
							<ul>
								<li>Préparer le rapport trimestriel</li>
								<li>Vérifier stocks carburant</li>
								<li>Planifier formation sécurité</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	</main>
</body>
</html>
