<?php
    include_once 'util.php';

    class DBConnector
    {
        var $pdo;

        public function __construct()
        {
            $dsn = "mysql:host=" . Util::$SERVER_NAME . ";dbname=" . Util::$DB_NAME . "";
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::MYSQL_ATTR_INIT_COMMAND => 'SET NAMES utf8',
          //      PDO::MYSQL_ATTR_SSL_CA => 'DigiCertGlobalRootCA.crt.pem',
              	PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT => false,
            ];

            try
            {
                $this->pdo = new PDO($dsn, Util::$DB_USER, Util::$DB_PASSWORD, $options);
                //   echo "Connected to DB sucessfully";

            }
            catch (PDOException $e)
            {
                echo $e->getMessage();
            }
        }

        public function connectDB(Type $var = null)
        {
            return $this->pdo;
        }

        public function closeDBConnection(Type $var = null)
        {
            $this->pdo = null;
        }
    }
?>