-- to handel data manually 
 
CREATE TABLE user2 (
id varchar(50) primary key   , 
username varchar(25) unique, 
email varchar(50) unique not null,
password  varchar(50) not null

);

